Once uploaded, you can access the file via:

Gateway: get http://localhost:8080/ipfs/{Hash}
API: post http://localhost:5001/api/v0/cat?arg={Hash}

- list files -> post http://localhost:5001/api/v0/pin/ls
- get file info -> POST http://localhost:5001/api/v0/object/stat?arg={Hash}
- upload from url -> POST http://localhost:5001/api/v0/add?url={URL}