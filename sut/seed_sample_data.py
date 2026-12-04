"""Fill a fresh local Mealie with the same sample data for every member, through Mealie's own API.

Run it once, after `docker compose up -d` in this folder and after cloning Mealie into `sut/mealie/`
(see docs/guide/SETUP-GUIDE.md):

    python seed_sample_data.py

It reads Mealie's own sample files from `sut/mealie/tests/data/` at run time; nothing from Mealie is copied
into our repository. It talks only to http://127.0.0.1:9925 and logs in with Mealie's default admin account.
Needs only Python 3 (no extra packages). Recipe images are downloaded from their original websites, so
internet access is needed for the pictures. Running it twice adds the recipes a second time.
"""
import datetime
import json
import sys
import urllib.error
import urllib.parse
import urllib.request
import uuid
from pathlib import Path

BASE = "http://127.0.0.1:9925"
DATA = Path(__file__).resolve().parent / "mealie" / "tests" / "data"
RECIPES = ["chunky-apple-cake.json", "best-homemade-salsa-recipe.json", "instant-pot-chicken-and-potatoes.json"]
TOKEN = None


def call(method, path, body=None, form=None, files=None):
    """Send one request; return (status, parsed JSON or error text)."""
    headers = {"Authorization": f"Bearer {TOKEN}"} if TOKEN else {}
    data = None
    if files is not None:
        boundary = uuid.uuid4().hex
        parts = [f'--{boundary}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
                 for k, v in (form or {}).items()]
        for k, p in files.items():
            parts.append(f'--{boundary}\r\nContent-Disposition: form-data; name="{k}"; filename="{p.name}"\r\n'
                         f"Content-Type: application/zip\r\n\r\n".encode() + p.read_bytes() + b"\r\n")
        parts.append(f"--{boundary}--\r\n".encode())
        data = b"".join(parts)
        headers["Content-Type"] = f"multipart/form-data; boundary={boundary}"
    elif form is not None:
        data = urllib.parse.urlencode(form).encode()
        headers["Content-Type"] = "application/x-www-form-urlencoded"
    elif body is not None:
        data = json.dumps(body).encode()
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(BASE + path, data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            raw = r.read()
            return r.status, (json.loads(raw) if raw else None)
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode(errors="replace")[:300]


def step(name, status, detail=""):
    print(f"[{status}] {name} {detail}".rstrip())


def main():
    global TOKEN
    sys.stdout.reconfigure(encoding="utf-8")
    if not DATA.is_dir():
        sys.exit(f"Mealie's sample files not found at {DATA}. Clone Mealie into sut/mealie first.")

    s, r = call("POST", "/api/auth/token", form={"username": "changeme@example.com", "password": "MyPassword"})
    step("log in (default admin)", s)
    if s != 200:
        sys.exit(f"Login failed: {r}")
    TOKEN = r["access_token"]

    # Mealie has built-in seeders for foods and units (labels come with them).
    for kind in ("foods", "units"):
        s, r = call("POST", f"/api/groups/seeders/{kind}", body={"locale": "en-US"})
        step(f"seed {kind}", s, "" if s == 200 else str(r))

    slugs = []
    for name in RECIPES:
        s, r = call("POST", "/api/recipes/create/html-or-json", body={"data": (DATA / "json" / name).read_text("utf-8")})
        step(f"import recipe {name}", s, str(r)[:120])
        if s == 201:
            slugs.append(r)

    s, r = call("POST", "/api/groups/migrations", form={"migration_type": "tandoor", "add_migration_tag": "true"},
                files={"archive": DATA / "migrations" / "tandoor.zip"})
    step("import tandoor.zip (migration from another recipe app)", s, r.get("status", "") if s == 200 else str(r))

    if slugs:
        s, recipe = call("GET", f"/api/recipes/{slugs[0]}")
        if s == 200:
            s, r = call("POST", "/api/households/mealplans",
                        body={"date": datetime.date.today().isoformat(), "entryType": "dinner", "recipeId": recipe["id"]})
            step("meal plan entry (today, dinner)", s)
            s, lst = call("POST", "/api/households/shopping/lists", body={"name": "Sample shopping list"})
            step("shopping list", s)
            if s == 201:
                s, r = call("POST", f"/api/households/shopping/lists/{lst['id']}/recipe", body=[{"recipeId": recipe["id"]}])
                step("add recipe ingredients to the list", s, f"items={len(r['listItems'])}" if s == 200 else str(r))

    print("--- totals ---")
    for label, path in (("recipes", "/api/recipes"), ("foods", "/api/foods"), ("units", "/api/units"),
                        ("labels", "/api/groups/labels"), ("meal plan entries", "/api/households/mealplans"),
                        ("shopping lists", "/api/households/shopping/lists")):
        s, r = call("GET", path + "?perPage=1")
        step(label, s, f"total={r.get('total')}" if s == 200 else str(r))


if __name__ == "__main__":
    main()
