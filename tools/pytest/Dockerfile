# Mealie's own image with pytest added. Mealie itself is not changed.
FROM ghcr.io/mealie-recipes/mealie:v3.32.0
RUN /opt/mealie/bin/python -m pip install --no-cache-dir pytest==9.2.0 pytest-asyncio==1.5.0 pytest-cov==7.1.0
WORKDIR /tests
ENTRYPOINT ["/opt/mealie/bin/python", "-m", "pytest", "-c", "/tools/pytest.ini", "--rootdir", "/tests"]
