import os, sys, requests

key = os.environ.get("RAPIDAPI_KEY")
if not key:
    raise SystemExit("Set RAPIDAPI_KEY first (free tier: https://rapidapi.com/logiover/api/global-universities-research-institutions-api)")

targets = sys.argv[1:] or ["alice@mit.edu", "student@ox.ac.uk", "user@gmail.com"]
host = "global-universities-research-institutions-api.p.rapidapi.com"
for item in targets:
    r = requests.get(
        f"https://{host}/by-domain",
        headers={"X-RapidAPI-Key": key, "X-RapidAPI-Host": host},
        params={"domain": item},
        timeout=15,
    )
    if r.status_code == 404:
        print(f"{item:25} -> NOT VERIFIED")
    else:
        inst = r.json()["data"]["primary_institution"]
        print(f"{item:25} -> VERIFIED: {inst['name']} ({inst['location']['country']})")
