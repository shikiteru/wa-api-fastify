# WhatsApp API

WhatsApp API using Node.js with Fastify and Baileys to manage WhatsApp communication.

## Description

This project is a WhatsApp API built using Node.js with the Fastify framework and Baileys library. This API allows you to initialize WhatsApp instances, connect to WhatsApp servers using QR code or pairing code, and send text messages.

## Features

- Initialize WhatsApp instances with key and phone number
- Connect to WhatsApp server using QR code or pairing code
- Send text messages

## Installation

```bash
# Clone repository
git clone https://github.com/username/whatsapp-api.git

# Enter project directory
cd whatsapp-api

# Install dependencies
npm install

# Run server
npm start
```

## Usage

### Initialize WhatsApp Instance

To initialize a WhatsApp instance, you need to provide a key and phone number.

```javascript
// Example request
POST /api/instance/init
Content-Type: application/json

{
  "key": "instance_key",
  "phone": "6281234567890"
}
```

```javascript
// Example response
{
  "success": true,
  "message": "Instance successfully initialized",
  "data": {
    "key": "instance_key",
    "phone": "6281234567890"
  }
}
```

### Connect to WhatsApp Server

#### Using Pairing Code (Recommended)

Currently, the connection method using QR code (both base64 and default) is still experiencing errors. Therefore, it is recommended to use the pairing code.

```javascript
// Contoh request
POST /api/instance/connect
Content-Type: application/json

{
  "key": "instance_key",
  "method": "pairing_code",
  "phone": "6281234567890"
}
```

```javascript
// Example response
{
  "success": true,
  "message": "Pairing code successfully created",
  "data": {
    "code": "123-456"
  }
}
```

#### Using QR Code (Not Recommended Currently)

```javascript
// Contoh request
POST /api/instance/connect
Content-Type: application/json

{
  "key": "instance_key",
  "method": "qr_code"
}
```

```javascript
// Example response (Currently still error)
{
  "success": false,
  "message": "An error occurred while creating QR code",
  "error": "Error details..."
}
```

### Send Text Message

```javascript
// Example request
POST /api/message/send
Content-Type: application/json

{
  "key": "instance_key",
  "phone": "6281234567890",
  "message": "Hello, this is a message from WhatsApp API!"
}
```

```javascript
// Example response
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "id": "message_id",
    "timestamp": 1621234567890
  }
}
```

## Important Notes

- Currently, connection using QR code (both base64 and default) is still experiencing errors. It is recommended to use the pairing code.
- Make sure the phone number used is registered with WhatsApp.

## Contribution

Contributions are always welcome. Please create a pull request to contribute to this project.

## License

[ISC](LICENSE)