"""Whisper large-v3 writes English words and numbers in Latin/digits (PAAA, experience, 51); make_cues_js.py cannot match those to the
Devanagari script words and only interpolates. This rewrites them in cue_words.json (backup cue_words_raw.json) and rebuilds site/cues.js.
python3 YouTube/Redevelopment/tools/fix_cues.py"""
import os, re, json, glob, shutil, subprocess, sys
RD = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); MK = os.path.normpath(os.path.join(RD, '..', '..', 'Reels', 'tools', 'make_cues_js.py'))
M = {'30': 'तीस', '20': 'वीस', '51': 'एकावन्न', '75': 'पंचाहत्तर', '35': 'पस्तीस', '300': 'तीनशे', '14': 'चौदा', '8': 'आठ', '9': 'नऊ', '2023': 'तेवीस', '2025': 'पंचवीस', '2026': 'सव्वीस', '2027': 'सव्वीस', '2001': 'एकोणीसचे',
     'unsafe': 'अनसेफ', 'declare': 'डिक्लेअर', 'dcr': 'डीसीआर', 'development': 'डेव्हलपमेंट', 'control': 'कंट्रोल', 'regulations': 'रेग्युलेशन्सनुसार', 'structural': 'स्ट्रक्चरल', 'audit': 'ऑडिट', 'engineer': 'इंजिनिअर',
     'c1': 'सीवन', 'c3': 'सीथ्री', 'nmmc': 'एनएमएमसी', 'pmc': 'पीएमसी', 'building': 'बिल्डिंग', 'fsi': 'एफएसआय', 'tdr': 'टीडीआर', 'financial': 'फायनान्शियल', 'udcpr': 'यूडीसीपीआर', 'experience': 'एक्सपीरियन्स',
     'quality': 'क्वालिटी', 'technical': 'टेक्निकल', 'capacity': 'कपॅसिटी', 'rates': 'रेट्स', 'builder': 'बिल्डर', 'selection': 'सिलेक्शनची', 'extension': 'एक्स्टेन्शन', 'paaa': 'पीएएए', 'paa': 'पीएएए', 'permanent': 'पर्मनंट',
     'alternate': 'ऑल्टरनेट', 'accommodation': 'अकोमोडेशन', 'agreement': 'अॅग्रीमेंट', 'registered': 'रजिस्टर्ड', 'registration': 'रजिस्ट्रेशन', 'da': 'डीए', 'fix': 'फिक्स', 'shifting': 'शिफ्टिंगचा', 'rent': 'रेंट',
     'oc': 'ओसी', 'occupancy': 'ऑक्युपन्सी', 'certificate': 'सर्टिफिकेट', 'construction': 'कन्स्ट्रक्शन', 'approved': 'अप्रूव्ड', 'plan': 'प्लॅनप्रमाणे', 'meeting': 'मीटिंग', 'approvals': 'अप्रूव्हल्स', 'ca': 'सीएला', 'sale': 'असेल'}
for d in sorted(glob.glob(os.path.join(RD, 'v1', 'reel_ch*'))):
    raw = os.path.join(d, 'cue_words_raw.json'); cw = os.path.join(d, 'cue_words.json')
    if not os.path.exists(raw): shutil.copy(cw, raw)
    W = json.load(open(raw, encoding='utf-8')); n = 0
    for w in W:
        k = re.sub(r'[^A-Za-z0-9]', '', w['w']).lower()
        if k in M: w['w'] = M[k]; n += 1
    json.dump(W, open(cw, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    subprocess.run([sys.executable, MK], cwd=d, check=True, capture_output=True); print(os.path.basename(d), n, 'words rewritten')
