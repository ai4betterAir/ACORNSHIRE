"""Build the private offline frame viewer. Only bundle local software examples."""
from pathlib import Path
import json
import argparse

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--examples',type=Path,help='Folder with the three software check JSON files')
parser.add_argument('--output',type=Path,default=Path('../Motacorn-Frame-Review.html'))
args=parser.parse_args()
examples=[]
if args.examples:
    for device in ['Tablet','Mobile','Desktop']:
        path=args.examples/f'test-{device}.json'
        r=json.loads(path.read_text())
        if r['gpu']!='software' or 'SwiftShader' not in r['renderer']:
            raise ValueError('Only SwiftShader test results can be included as examples.')
        examples.append((f'Example · {device} layout · software',r))
template=Path(__file__).with_suffix('.html').read_text()
assert template.count('__EXAMPLES__')==1
args.output.write_text(template.replace('__EXAMPLES__',json.dumps(examples,allow_nan=False).replace('<',r'\u003c')))
