N=$(python3 -c "import json;print(len(json.load(open('d/lines.json'))))")
while [ $(ls d/vo | wc -l) -lt $N ]; do q/bin/python d/gv.py d/lines.json 3 >> d/gv.log 2>&1; sleep 2; done
