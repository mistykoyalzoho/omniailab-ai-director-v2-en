# ---
# name: omniailab-motion-jianying-windows-draft
# description: Windows version Jianying draft installation module.
# version: 2.2.1
# author: OmniAiLab
# developer: Mochiball
# agent_created: true
# Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
# Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
# ---

"""Windows version Jianying draft installation module.

⚠️ Not verified on a real Windows machine—implemented according to the official pyJianYingDraft support path 
(upstream fully tested and passed for all generation directions in Jianying Professional 5.9 and 10.8).
For first-time use, run a minimum draft validation first (refer to the smoke test section in references/jianying-export.md).

The Windows version is much simpler than the Mac version (mac_draft.py), eliminating all three Mac pitfalls:
- The entry file name is simply draft_content.json (native output of pyJianYingDraft, no renaming needed);
- There is no root_meta_info.json registry; Jianying scans the draft root directory by itself—if a new draft does not appear,
  enter and exit any existing draft, or restart Jianying to refresh the list; directories to be deleted for replacement/uninstallation 
  are placed under .vs-export-trash/ in the draft root (nested one level deep, so scanning will not recognize them as ghost drafts);
- As a non-sandboxed application, it can reference media from any absolute path. bundle_media remains enabled by default:
  after the draft becomes self-contained, the entire directory can be migrated, and it also prevents "media missing" errors if original materials are moved.

Opening plain-text drafts in newer versions of Jianying will also trigger an upgrade save—one-way conversion,
meaning re-exporting overwrites via re-installation.
"""

import json
import os
import shutil
import subprocess
import time
import unicodedata


def default_draft_root() -> str:
    """Default draft root directory for Jianying Professional on Windows; if the user has changed the draft location,
    the actual path in Jianying's `Global Settings - Draft Location` takes precedence and should be passed as a parameter to install()."""
    for candidate in (
        os.path.expandvars(
            r"%LOCALAPPDATA%\JianyingPro\User Data\Projects\com.lveditor.draft"),
        os.path.expanduser(r"~\JianyingPro Drafts"),
    ):
        if os.path.isdir(candidate):
            return candidate
    raise FileNotFoundError(
        "Jianying draft root directory not found. Please check Jianying's `Global Settings - Draft Location` and pass it explicitly.")


def jianying_running() -> bool:
    out = subprocess.run(
        ["tasklist", "/FI", "IMAGENAME eq JianyingPro.exe", "/NH"],
        capture_output=True, text=True).stdout
    return "JianyingPro" in out


def _validate_draft_name(draft_name: str, root: str) -> str:
    """Validate the draft name and return the target path.

    install/uninstall perform rmtree/rename on the target path. If the draft name contains path separators,
    drive letters, or `..`, it will escape the draft root directory (arbitrary directory deletion), which must be rejected.
    """
    if (not draft_name or draft_name in (".", "..")
            or "/" in draft_name or "\\" in draft_name or ":" in draft_name
            or os.path.isabs(draft_name)):
        raise ValueError(
            f"Invalid draft name {draft_name!r}: cannot be empty, contain path separators, or be an absolute path")
    target = os.path.realpath(os.path.join(root, draft_name))
    if os.path.dirname(target) != os.path.realpath(root):
        raise ValueError(f"Draft name {draft_name!r} escapes the draft root directory after resolution: {target}")
    return os.path.join(root, draft_name)


def _write_json_atomic(path: str, obj: dict) -> None:
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False)
    os.replace(tmp, path)


def _trash_dir(root: str) -> str:
    """Directories to be deleted for replacement/uninstallation are uniformly placed here.
    Jianying identifies drafts by <draft root>/<directory>/draft_content.json; nesting one level deep prevents them from being scanned as ghost drafts;
    rename within the same file system maintains atomicity."""
    d = os.path.join(root, ".vs-export-trash")
    os.makedirs(d, exist_ok=True)
    return d


def _name_key(name: str) -> str:
    """Filename occupation key: Unicode normalization + casefold. NTFS is case-insensitive by default,
    so clip.mp4 and CLIP.mp4 are the same file."""
    return unicodedata.normalize("NFC", name).casefold()


def _unique_name(name: str, used_keys: set) -> str:
    """Generate a filename with a unique occupation key (looping increment suffix to prevent secondary collisions)."""
    if _name_key(name) not in used_keys:
        return name
    stem, ext = os.path.splitext(name)
    i = 2
    while _name_key(f"{stem}-{i}{ext}") in used_keys:
        i += 1
    return f"{stem}-{i}{ext}"


def bundle_media(draft_dir: str, draft_name: str, draft_root: str) -> None:
    """Copy all media into the draft directory Resources/ and rewrite material paths (atomic write-back)."""
    content_path = os.path.join(draft_dir, "draft_content.json")
    with open(content_path, encoding="utf-8") as f:
        content = json.load(f)

    res_dir = os.path.join(draft_dir, "Resources")
    os.makedirs(res_dir, exist_ok=True)
    final_base = os.path.join(draft_root, draft_name, "Resources")
    mapping: dict[str, str] = {}
    used_keys: set[str] = set()
    for kind in ("videos", "audios"):
        for m in content["materials"].get(kind, []):
            src = m["path"]
            if src.startswith(final_base + os.sep):
                # Retry scenario: path is already at the final location—if the staging copy still exists, consider it bundled
                local = os.path.join(res_dir, os.path.basename(src))
                if not os.path.exists(local):
                    raise FileNotFoundError(
                        f"Material points to uninstalled final location and staging copy is missing: {src}")
                used_keys.add(_name_key(os.path.basename(src)))
                continue
            if src not in mapping:
                name = _unique_name(os.path.basename(src), used_keys)
                used_keys.add(_name_key(name))
                shutil.copy2(src, os.path.join(res_dir, name))
                mapping[src] = os.path.join(final_base, name)
            m["path"] = mapping[src]

    _write_json_atomic(content_path, content)


def install(draft_dir: str, draft_name: str, draft_root: str | None = None,
            bundle: bool = True) -> str:
    """Install the draft directory generated by pyJianYingDraft into the Windows Jianying draft library.

    Old drafts are first moved to the recycle directory to be preserved, and cleaned up only after successful installation;
    upon failure, old drafts are restored and new drafts are moved back to the staging directory. Cleanup failures will prompt the path rather than being silently swallowed.
    """
    if jianying_running():
        raise RuntimeError("Jianying is running. Please exit completely before executing.")
    root = draft_root or default_draft_root()
    target = _validate_draft_name(draft_name, root)
    if bundle:
        bundle_media(draft_dir, draft_name, root)
    old = None
    if os.path.exists(target):
        old = os.path.join(
            _trash_dir(root),
            f"{draft_name}.replaced-{time.strftime('%Y%m%d-%H%M%S')}")
        os.rename(target, old)
    try:
        shutil.move(draft_dir, target)
    except BaseException:
        try:  # Rollback: new draft moved back to staging directory, old draft restored
            if os.path.exists(target):
                if os.path.exists(draft_dir):
                    shutil.rmtree(target, ignore_errors=True)
                else:
                    shutil.move(target, draft_dir)
            if old and os.path.exists(old):
                os.rename(old, target)
        finally:
            raise
    if old:
        try:
            shutil.rmtree(old)
        except OSError as e:
            print(f"[warn] Failed to delete old draft copy (located in recycle directory, will not be scanned by Jianying), "
                  f"please clean up manually: {old} ({e})")
    return target


def uninstall(draft_name: str, draft_root: str | None = None) -> None:
    """Delete the specified draft. First move to the recycle directory then delete: residues from mid-deletion failures 
    will not be scanned as ghost drafts by Jianying, the target name can be reused immediately, and manual cleanup is prompted."""
    if jianying_running():
        raise RuntimeError("Jianying is running. Please exit completely before executing.")
    root = draft_root or default_draft_root()
    target = _validate_draft_name(draft_name, root)
    if not os.path.exists(target):
        return
    tmp = os.path.join(
        _trash_dir(root),
        f"{draft_name}.uninstall-{time.strftime('%Y%m%d-%H%M%S')}")
    os.rename(target, tmp)
    try:
        shutil.rmtree(tmp)
    except OSError as e:
        print(f"[warn] Residue remains in the recycle directory (will not be scanned by Jianying), "
              f"please clean up manually: {tmp} ({e})")
# ---
# © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, propagation, or secondary distribution is prohibited.
