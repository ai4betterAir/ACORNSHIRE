"""Optional, temporary HTTP server for browsers that cannot play an HTML file."""
import argparse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from ipaddress import ip_address, ip_network
from pathlib import Path
from secrets import token_urlsafe
from urllib.parse import urlsplit

private = tuple(map(ip_network, ('10.0.0.0/8','172.16.0.0/12','192.168.0.0/16')))
def local(address):
    return address.is_loopback or any(address in network for network in private)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--host', default='127.0.0.1',
                        help='Use your computer’s private IPv4 address to test on trusted Wi-Fi.')
    parser.add_argument('--port',type=int,default=0)
    args=parser.parse_args()
    host=ip_address(args.host)
    if host.version!=4 or not local(host):
        parser.error('Use an IPv4 loopback address or the private IPv4 address of the computer.')
    prefix='/'+token_urlsafe(16)+'/'
    root=Path(__file__).resolve().parent
    if not (root/'Motacorn-25.html').exists():
        root=root.parent.parent
    pages={prefix:root/'Motacorn-25-Frame-Test.html',prefix+'ride':root/'Motacorn-25.html'}
    if not all(p.is_file() for p in pages.values()):
        parser.error('Extract the ZIP and leave both HTML files beside this script.')

    class LocalPages(BaseHTTPRequestHandler):
        def do_GET(self):
            path=pages.get(urlsplit(self.path).path)
            if not path or not local(ip_address(self.client_address[0])):
                self.send_error(404)
                return
            data=path.read_bytes()
            self.send_response(200)
            self.send_header('Content-Type','text/html; charset=utf-8')
            self.send_header('Content-Length',str(len(data)))
            self.send_header('Cache-Control','no-store')
            self.send_header('Referrer-Policy','no-referrer')
            self.send_header('X-Content-Type-Options','nosniff')
            self.end_headers()
            self.wfile.write(data)

        def log_message(self,*args):
            pass

    with ThreadingHTTPServer((str(host),args.port),LocalPages) as server:
        url='http://'+str(host)+':'+str(server.server_port)+prefix
        print('Frame test  '+url)
        print('Game        '+url+'ride')
        print('Use only on trusted networks. Press Ctrl+C to stop.',flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__=='__main__':
    main()
