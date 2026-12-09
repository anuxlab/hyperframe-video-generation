#!/usr/bin/env python3
"""Tiny config reader (no jq dependency). usage: cfg.py <cfg.json> ids|durations|crossfade|overlays|matrix|get <key>"""
import json, sys
cfg = json.load(open(sys.argv[1])); cmd = sys.argv[2]
items = cfg.get('scenes') or cfg.get('pieces')
if cmd == 'ids': print('\n'.join(i['id'] for i in items if not i.get('overlay')))
elif cmd == 'durations': print('\n'.join(str(i['duration']) for i in items if not i.get('overlay')))
elif cmd == 'overlays': print('\n'.join(i['id'] for i in items if i.get('overlay')))
elif cmd == 'crossfade': print(cfg.get('crossfade', 0.5))
elif cmd == 'get': print(cfg[sys.argv[3]])
elif cmd == 'matrix':
    print(json.dumps({'include': [{'id': i['id'], 'duration': i['duration'], 'format': i.get('format', 'mp4')} for i in items]}, separators=(',', ':')))
