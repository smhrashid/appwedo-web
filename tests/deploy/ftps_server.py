"""A small FTPS server for the deployment tests.

Usage: ftps_server.py <folder> <work folder>
Encryption is required, as on the real server. Tests make it fail on purpose by
writing "<COMMAND> <text in the path> <refuse|once|drop>" to <work folder>/fault.
"""

import datetime
import pathlib
import sys

from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from pyftpdlib.authorizers import DummyAuthorizer
from pyftpdlib.handlers import TLS_FTPHandler
from pyftpdlib.servers import FTPServer

root, work = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
fault = work / "fault"

key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
name = x509.Name([x509.NameAttribute(x509.NameOID.COMMON_NAME, "hosting.example.test")])
now = datetime.datetime.now(datetime.timezone.utc)
certificate = (
    x509.CertificateBuilder()
    .subject_name(name)
    .issuer_name(name)
    .public_key(key.public_key())
    .serial_number(x509.random_serial_number())
    .not_valid_before(now - datetime.timedelta(days=1))
    .not_valid_after(now + datetime.timedelta(days=1))
    .add_extension(x509.SubjectAlternativeName([x509.DNSName("hosting.example.test")]), critical=False)
    .add_extension(x509.BasicConstraints(ca=True, path_length=None), critical=True)
    .sign(key, hashes.SHA256())
)
public_pem = certificate.public_bytes(serialization.Encoding.PEM)
private_pem = key.private_bytes(
    serialization.Encoding.PEM, serialization.PrivateFormat.TraditionalOpenSSL, serialization.NoEncryption()
)
(work / "ca.pem").write_bytes(public_pem)
(work / "server.pem").write_bytes(private_pem + public_pem)


class Handler(TLS_FTPHandler):
    certfile = str(work / "server.pem")
    tls_control_required = True
    tls_data_required = True
    banner = "Test server ready."
    auth_failed_timeout = 0

    def pre_process_command(self, line, cmd, arg):
        if fault.exists():
            command, text, action = fault.read_text().split()
            if cmd == command and text in arg:
                if action == "drop":
                    fault.unlink()
                    self.close()
                else:
                    if action == "once":
                        fault.unlink()
                    self.respond("553 Refused by the test.")
                return
        super().pre_process_command(line, cmd, arg)


authorizer = DummyAuthorizer()
authorizer.add_user("deployer", "correct-password", str(root), perm="elradfmwMT")
Handler.authorizer = authorizer
server = FTPServer(("127.0.0.1", 0), Handler)
print(server.address[1], flush=True)
server.serve_forever()
