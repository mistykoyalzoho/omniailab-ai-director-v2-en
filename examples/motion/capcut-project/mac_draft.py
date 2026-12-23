# ---
# name: omniailab-motion-jianying-mac-draft
# description: Jianying Mac version plain-text draft installation module (verified on 11.2, 2025-08).
# version: 2.2.1
# author: OmniAiLab
# developer: Mochiball
# agent_created: true
# Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
# Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
# ---

"""Jianying Mac version plain-text draft installation module (verified on 11.2, 2025-08).

pyJianYingDraft generates drafts according to the Windows 5.9 format; this module 
fills in the Mac version differences and installs them into the draft library.
There are three differences (all conclusions from local reverse-engineering, see smoke_test.py):

1. The entry file name is draft_info.json (called draft_content.json on Windows);
2. The platform field must specify os=mac and include machine fingerprints 
   (automatically scanned and retrieved from local plain-text old drafts);
3. draft_meta_info.json's draft_materials (type 0) must register all media, and 
   since Jianying is a sandboxed application (com.lemon.lvpro), media must be 
   bundled into the draft Resources/ folder, otherwise a "No access permission" 
   error is reported.

The new version of Jianying will automatically upgrade and encrypt/save plain-text 
drafts upon opening—this is a one-way conversion and expected behavior.

⚠️ Privacy: The generated draft's platform field contains local device identifiers 
(device_id/hard_disk_id/mac_address, copied from plain-text old drafts; the minimum 
necessary field set has not been verified). **Do not directly distribute self-contained 
draft directories** to others—external delivery should only include the rendered 
final cut, or be re-exported on the receiving machine.
"""

import json
import os
import shutil
import subprocess
import time
import unicodedata
import uuid

DRAFT_ROOT = os.path.expanduser(
    "~/Movies/JianyingPro/User Data/Projects/com.lveditor.draft")
ROOT_META = os.path.join(DRAFT_ROOT, "root_meta_info.json")


def jianying_running() -> bool:
    out = subprocess.run(["pgrep", "-fl", "-i", "JianyingPro"],
                         capture_output=True, text=True).stdout
    return bool(out.strip())


def _validate_draft_name(draft_name: str) -> str:
    """Validate the draft name and return the resolved target path.

    install/uninstall performs rmtree/rename on the target path. If the draft name 
    contains path separators or `..`, it will escape the draft root directory 
    (arbitrary directory deletion), so it must be rejected.
    """
    if (not draft_name or draft_name in (".", "..")
            or "/" in draft_name or "\\" in draft_name
            or os.path.isabs(draft_name)):
        raise ValueError(
            f"Invalid draft name {draft_name!r}: cannot be empty, contain path separators, or be an absolute path")
    target = os.path.realpath(os.path.join(DRAFT_ROOT, draft_name))
    if os.path.dirname(target) != os.path.realpath(DRAFT_ROOT):
        raise ValueError(f"Draft name {draft_name!r} escaped draft root directory after resolution: {target}")
    return os.path.join(DRAFT_ROOT, draft_name)


def _write_json_atomic(path: str, obj: dict) -> None:
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False)
    os.replace(tmp, path)


def _load_platform(draft_dir: str) -> dict | None:
    """Read the platform machine fingerprint from a plain-text draft; return None if unreadable."""
    try:
        with open(os.path.join(draft_dir, "draft_info.json"),
                  encoding="utf-8") as f:
            platform = json.load(f).get("platform", {})
    except (OSError, json.JSONDecodeError, UnicodeDecodeError):
        return None
    if isinstance(platform, dict) and platform.get("device_id") \
            and platform.get("os") == "mac":
        return {k: platform[k] for k in
                ("os", "app_version", "device_id", "hard_disk_id",
                 "mac_address") if k in platform}
    return None


def _mac_platform(donor_draft: str | None = None,
                  allow_missing_fingerprint: bool = False) -> dict:
    """Retrieve Mac platform fingerprint: explicit donor > auto-scan plain-text old drafts in the draft library.

    Jianying 6+ encrypts drafts after saving, but earlier created drafts that have 
    never been reopened remain in plain text, from which local device_id / hard_disk_id 
    can be copied. Brand new machines often lack plain-text old drafts, and whether 
    "fingerprintless drafts can be loaded by Jianying" is unverified—default to 
    explicit failure rather than discovering it fails to open after installation;
    if you really want to experiment with the fingerprintless path, explicitly pass 
    allow_missing_fingerprint=True.
    """
    if donor_draft:
        platform = _load_platform(donor_draft)
        if platform is None:
            raise ValueError(
                f"Specified donor draft is unavailable (not plain text or missing device_id): {donor_draft}")
        return platform
    try:
        entries = sorted(os.listdir(DRAFT_ROOT))
    except OSError:
        entries = []
    for name in entries:
        platform = _load_platform(os.path.join(DRAFT_ROOT, name))
        if platform:
            return platform
    if not allow_missing_fingerprint:
        raise RuntimeError(
            "No plain-text old draft from which to copy device fingerprint was found in the draft library. Fingerprintless drafts are unverified, "
            "aborted. Options: ① Create any new draft in Jianying and exit immediately; if it remains "
            "in plain text, it can be automatically scanned (new versions of Jianying will encrypt it, highly unlikely); ② Use the "
            "donor_draft parameter to specify a plain-text draft path; ③ Pass "
            "allow_missing_fingerprint=True to experiment with fingerprintless installation (at your own risk)")
    print("[warn] Experimental mode: platform is missing machine fingerprint (device_id, etc.), "
          "Jianying may reject loading")
    return {"os": "mac", "app_version": "5.4.0"}


def _name_key(name: str) -> str:
    """Filename occupation key: Unicode normalization + casefold. macOS APFS / Windows NTFS 
    are case-insensitive by default; clip.mp4 and CLIP.mp4 are the same file."""
    return unicodedata.normalize("NFC", name).casefold()


def _unique_name(name: str, used_keys: set) -> str:
    """Generate a unique filename for the occupation key (looping increment suffix, avoiding secondary collisions)."""
    if _name_key(name) not in used_keys:
        return name
    stem, ext = os.path.splitext(name)
    i = 2
    while _name_key(f"{stem}-{i}{ext}") in used_keys:
        i += 1
    return f"{stem}-{i}{ext}"


def _bundle_media(content: dict, draft_dir: str, draft_name: str) -> int:
    """Copy all media into the draft directory Resources/ and rewrite asset paths, returning total bytes.

    Jianying Mac version is a sandboxed application (com.lemon.lvpro) and can only access ~/Movies (container symlink)
    and paths authorized by the user through the file picker; referencing media outside the draft directory 
    reports a "No access permission" error (verified 2025-08). Bundling into the draft directory 
    solves this once and for all, making the draft self-contained as well.
    """
    res_dir = os.path.join(draft_dir, "Resources")
    os.makedirs(res_dir, exist_ok=True)
    final_base = os.path.join(DRAFT_ROOT, draft_name, "Resources")
    mapping: dict[str, str] = {}
    used_keys: set[str] = set()
    total_size = 0
    for kind in ("videos", "audios"):
        for m in content["materials"].get(kind, []):
            src = m["path"]
            if src.startswith(final_base + os.sep):
                # Retry scenario: older workflows might have already rewritten the path to the final location—
                # if the temporary copy still exists, consider it bundled, otherwise fail explicitly
                local = os.path.join(res_dir, os.path.basename(src))
                if not os.path.exists(local):
                    raise FileNotFoundError(
                        f"Asset points to an uninstalled final location and the temporary copy is missing: {src}")
                used_keys.add(_name_key(os.path.basename(src)))
                total_size += os.path.getsize(local)
                continue
            if src not in mapping:
                name = _unique_name(os.path.basename(src), used_keys)
                used_keys.add(_name_key(name))
                shutil.copy2(src, os.path.join(res_dir, name))
                total_size += os.path.getsize(src)
                mapping[src] = os.path.join(final_base, name)
            m["path"] = mapping[src]
    return total_size


def _material_records(content: dict, now_us: int) -> list[dict]:
    """Derive Mac version media pool registration records from draft_content's materials.

    Opening the draft when registration is missing will pop up "Media missing, please relink" (verified 2025-08)."""
    records = []
    for kind, metetype in (("videos", None), ("audios", "music")):
        for m in content["materials"].get(kind, []):
            records.append({
                "create_time": now_us // 1_000_000,
                "duration": m["duration"],
                "extra_info": (m.get("material_name") or m.get("name")
                               or os.path.basename(m["path"])),
                "file_Path": m["path"],
                "height": m.get("height", 0),
                "id": str(uuid.uuid4()),
                "import_time": now_us // 1_000_000,
                "import_time_ms": now_us,
                "item_source": 1,
                "md5": "",
                # Image assets in the videos group have type=photo, registration must also follow with photo
                "metetype": metetype or ("photo" if m.get("type") == "photo"
                                         else "video"),
                "roughcut_time_range": {"duration": -1, "start": -1},
                "sub_time_range": {"duration": -1, "start": -1},
                "type": 0,
                "width": m.get("width", 0),
            })
    return records


def macify(draft_dir: str, draft_name: str, bundle_media: bool = True,
           donor_draft: str | None = None,
           allow_missing_fingerprint: bool = False) -> dict:
    """Supplement a 5.9/Windows format draft into what the Mac version recognizes, returning information required for registration."""
    _validate_draft_name(draft_name)
    # Fingerprint parsing placed first: fail before copying any media if a brand-new machine lacks a donor
    platform = _mac_platform(donor_draft, allow_missing_fingerprint)

    # Fully read and validate all inputs (content + meta) first before touching disk—any JSON
    # corruption fails before any rewriting occurs, keeping staging intact for direct retry
    content_path = os.path.join(draft_dir, "draft_content.json")
    meta_path = os.path.join(draft_dir, "draft_meta_info.json")
    with open(content_path, encoding="utf-8") as f:
        content = json.load(f)
    with open(meta_path, encoding="utf-8") as f:
        meta = json.load(f)

    bundled_size = None
    if bundle_media:
        bundled_size = _bundle_media(content, draft_dir, draft_name)

    for key in ("platform", "last_modified_platform"):
        content[key] = {**content[key], **platform}

    now_us = int(time.time() * 1_000_000)
    records = _material_records(content, now_us)
    if bundled_size is not None:
        materials_size = bundled_size
    else:  # Unbundled: asset path is the original location, measure directly
        materials_size = sum(
            os.path.getsize(p) for p in {r["file_Path"] for r in records}
            if os.path.exists(p))

    fold_path = os.path.join(DRAFT_ROOT, draft_name)
    meta.update({
        "draft_fold_path": fold_path,
        "draft_root_path": DRAFT_ROOT,
        "draft_name": draft_name,
        "tm_draft_create": now_us,
        "tm_draft_modified": now_us,
        "tm_duration": content["duration"],
        "draft_timeline_materials_size_": materials_size,
    })
    meta.pop("draft_is_ai_translate", None)
    for group in meta.get("draft_materials", []):
        if group.get("type") == 0:
            group["value"] = records

    # Cover: Extract the first frame from the first video asset (draft list displays abnormally when cover is missing).
    # In bundle mode, asset paths already point to the final installed location, so frame extraction must use the copy in the staging directory.
    videos = content["materials"].get("videos", [])
    if videos:
        cover_src = videos[0]["path"]
        if bundle_media:
            cover_src = os.path.join(draft_dir, "Resources",
                                     os.path.basename(cover_src))
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error",
                        "-i", cover_src, "-frames:v", "1",
                        os.path.join(draft_dir, "draft_cover.jpg")],
                       check=False)

    # Unified atomic write (any failure before reaching here will not touch the original JSON).
    # Mac version entry filename is draft_info.json; draft_content.json is left for Windows tools.
    _write_json_atomic(content_path, content)
    _write_json_atomic(os.path.join(draft_dir, "draft_info.json"), content)
    _write_json_atomic(meta_path, meta)

    return {
        "draft_id": meta.get("draft_id") or str(uuid.uuid4()).upper(),
        "fold_path": fold_path,
        "duration": content["duration"],
        "materials_size": materials_size,
        "tm": now_us,
    }


def _registry_entry(info: dict, draft_name: str) -> dict:
    """Construct a registry entry based on the actual measured schema of the local root_meta_info.json."""
    return {
        "cloud_draft_cover": False,
        "cloud_draft_sync": False,
        "draft_cloud_last_action_download": False,
        "draft_cloud_purchase_info": "",
        "draft_cloud_template_id": "",
        "draft_cloud_tutorial_info": "",
        "draft_cloud_videocut_purchase_info": "",
        "draft_cover": os.path.join(info["fold_path"], "draft_cover.jpg"),
        "draft_fold_path": info["fold_path"],
        "draft_id": info["draft_id"],
        "draft_is_ai_shorts": False,
        "draft_is_cloud_temp_draft": False,
        "draft_is_invisible": False,
        "draft_is_pippit_draft": False,
        "draft_is_web_article_video": False,
        "draft_json_file": os.path.join(info["fold_path"], "draft_info.json"),
        "draft_name": draft_name,
        "draft_new_version": "",
        "draft_root_path": DRAFT_ROOT,
        "draft_timeline_materials_size": info["materials_size"],
        "draft_type": "",
        "draft_web_article_video_enter_from": "",
        "pippit_avatar_url": "",
        "pippit_extra_info": "",
        "pippit_id": "",
        "pippit_user_name": "",
        "streaming_edit_draft_ready": True,
        "tm_draft_cloud_completed": "",
        "tm_draft_cloud_entry_id": -1,
        "tm_draft_cloud_modified": 0,
        "tm_draft_cloud_parent_entry_id": -1,
        "tm_draft_cloud_space_id": -1,
        "tm_draft_cloud_user_id": -1,
        "tm_draft_create": info["tm"],
        "tm_draft_modified": info["tm"],
        "tm_draft_removed": 0,
        "tm_duration": info["duration"],
    }


def _backup_registry() -> str:
    bak = ROOT_META + time.strftime(".%Y%m%d-%H%M%S.bak")
    shutil.copy2(ROOT_META, bak)
    return bak


def _trash_dir() -> str:
    """Pending deletion directories for replacement/uninstallation are uniformly placed here. CapCut identifies drafts
    by <draft_root>/<directory>/draft_info.json; nesting an extra layer prevents them from being scanned as ghost drafts (same location
    as CapCut's own .recycle_bin); rename maintains atomicity within the same file system."""
    d = os.path.join(DRAFT_ROOT, ".vs-export-trash")
    os.makedirs(d, exist_ok=True)
    return d


def install(draft_dir: str, draft_name: str, info: dict) -> str:
    """Install the macified draft directory into the draft library and register it, returning the registry backup path.

    Order guarantees roll-back capability: parse and back up the registry first (fails before touching the live environment), rename the old draft
    to retain it rather than deleting it directly, and write the registry atomically. If any step fails, restore the old draft and registry,
    and return the new draft to the staging directory.
    """
    if jianying_running():
        raise RuntimeError("CapCut is running. Please completely quit (Cmd+Q) before executing.")
    target = _validate_draft_name(draft_name)

    # 1) Read and parse the registry first—fail if JSON is corrupted before touching any live environment
    with open(ROOT_META, encoding="utf-8") as f:
        root = json.load(f)
    # 2) Back up the registry
    bak = _backup_registry()
    # 3) Move the old draft into the recycle directory to retain it, clean up only after success
    old = None
    if os.path.exists(target):
        old = os.path.join(
            _trash_dir(),
            f"{draft_name}.replaced-{time.strftime('%Y%m%d-%H%M%S')}")
        os.rename(target, old)
    try:
        shutil.move(draft_dir, target)
        root["all_draft_store"] = [e for e in root["all_draft_store"]
                                   if e.get("draft_name") != draft_name]
        root["all_draft_store"].insert(0, _registry_entry(info, draft_name))
        _write_json_atomic(ROOT_META, root)
    except BaseException:
        try:  # Rollback: return new draft to staging directory, reset old draft and registry
            if os.path.exists(target):
                if os.path.exists(draft_dir):
                    shutil.rmtree(target, ignore_errors=True)
                else:
                    shutil.move(target, draft_dir)
            if old and os.path.exists(old):
                os.rename(old, target)
            shutil.copy2(bak, ROOT_META)
        finally:
            raise
    if old:
        try:
            shutil.rmtree(old)
        except OSError as e:
            print(f"[warn] Failed to delete old draft copy (located in recycle directory, does not affect CapCut"
                  f" display), please clean up manually: {old} ({e})")
    return bak


def uninstall(draft_name: str) -> None:
    """Delete the specified draft and remove it from the registry (only modifies this entry, does not roll back other changes).

    Order guarantees consistency: rename the draft to a temporary directory first -> update the registry atomically -> then actually delete.
    If the registry update fails, the draft is reset; if temporary directory deletion fails, only a clearly named residue is left
    (registry and CapCut view are already consistent), with a prompt for manual cleanup.
    """
    if jianying_running():
        raise RuntimeError("CapCut is running. Please completely quit (Cmd+Q) before executing.")
    target = _validate_draft_name(draft_name)
    with open(ROOT_META, encoding="utf-8") as f:
        root = json.load(f)
    _backup_registry()
    tmp = None
    if os.path.exists(target):
        tmp = os.path.join(
            _trash_dir(),
            f"{draft_name}.uninstall-{time.strftime('%Y%m%d-%H%M%S')}")
        os.rename(target, tmp)
    try:
        root["all_draft_store"] = [e for e in root["all_draft_store"]
                                   if e.get("draft_name") != draft_name]
        _write_json_atomic(ROOT_META, root)
    except BaseException:
        if tmp and os.path.exists(tmp):
            os.rename(tmp, target)
        raise
    if tmp:
        try:
            shutil.rmtree(tmp)
        except OSError as e:
            print(f"[warn] Registry updated, residue left in recycle directory (does not affect CapCut display),"
                  f" please clean up manually: {tmp} ({e})")
# ---
# © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
