export const InstancesPostSchema = {
  body: {
    type: "object",
    required: ["phoneNumber"],
    properties: {
      key: {
        type: "string",
        description: "Optional instance key; default UUID if empty",
        example: "instances1",
      },
      phoneNumber: {
        type: "string",
        description: "Phone number in E.164 format",
        pattern: "^[0-9]+$",
        minLength: 10,
        maxLength: 15,
        example: "6281234567890",
      },
    },
  },
  response: {
    201: {
      description: "Instance created",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              success: {
                type: "boolean",
                description: "Success status",
                example: true,
              },
              message: {
                type: "string",
                description: "Success message",
                example: "Instance created",
              },
              key: {
                type: "string",
                description: "Instance key",
                example: "instances1",
              },
              phoneNumber: {
                type: "string",
                description: "Phone number in E.164 format",
                example: "6281234567890",
              },
            },
          },
        },
      },
    },
    400: {
      description: "Bad request",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              success: {
                type: "boolean",
                description: "Success status",
                example: false,
              },
              message: {
                type: "string",
                description: "Error message",
                example: "Phone number is required",
              },
              error: {
                type: "string",
                description: "Error message",
                example: "PHONE_NUMBER_REQUIRED",
              },
            },
          },
        },
      },
    },
  },
  tags: ["instances"],
};

export const InstancesDeleteSchema = {
  querystring: {
    type: "object",
    required: ["key"],
    properties: { key: { type: "string" } },
  },
  tags: ["instances"],
};

export const QrGetSchema = {
  querystring: {
    type: "object",
    required: ["key"],
    properties: {
      key: { type: "string", description: "Instance key" },
      type: {
        type: "string",
        enum: ["pairingCode", "base64"],
        nullable: true,
        description: "Recommended: pairingCode;",
      },
    },
  },
  response: {
    200: {
      description: "QR or pairing code generated",
      oneOf: [
        {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              const: true,
              description: "Success status",
              example: true,
            },
            message: { type: "string", example: "QR code generated" },
            qr: {
              type: "string",
              description: "DataURL base64",
              example: "data:image/png;base64,iVBOR...",
            },
          },
          required: ["success", "message", "qr"],
          additionalProperties: false,
        },
        {
          type: "object",
          properties: {
            success: { type: "boolean", const: true, example: true },
            message: { type: "string", example: "Pairing code generated" },
            pairingCode: { type: "string", example: "12-345-678" },
          },
          required: ["success", "message", "pairingCode"],
          additionalProperties: false,
        },
      ],
    },
    400: {
      description: "Bad request",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              success: {
                type: "boolean",
                description: "Success status",
                example: false,
              },
              message: {
                type: "string",
                description: "Error message",
                example: "Instance not found",
              },
              error: {
                type: "string",
                description: "Error message",
                example: "INSTANCE_NOT_FOUND",
              },
            },
          },
        },
      },
    },
  },
  tags: ["qr"],
};

export const MessagePostSchema = {
  body: {
    type: "object",
    required: ["phone", "message"],
    properties: {
      phone: {
        type: "string",
        description: "E.164 digits without plus",
        example: "6281234567890",
      },
      message: {
        type: "string",
        description: "Message to send",
        example: "Hello World",
      },
    },
  },
  querystring: {
    type: "object",
    required: ["key"],
    properties: {
      key: {
        type: "string",
        description: "Instance key",
        example: "instances1",
      },
    },
  },
  response: {
    200: {
      description: "Message sent",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              success: {
                type: "boolean",
                description: "Success status",
                example: true,
              },
              message: {
                type: "string",
                description: "Success message",
                example: "Message sent",
              },
              data: {
                type: "object",
                properties: {
                  phone: {
                    type: "string",
                    description: "Phone number in E.164 format",
                    example: "6281234567890",
                  },
                  message: {
                    type: "string",
                    description: "Message sent",
                    example: "Hello World",
                  },
                },
              },
            },
          },
        },
      },
    },
    400: {
      description: "Bad request",
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              success: {
                type: "boolean",
                description: "Success status",
                example: false,
              },
              message: {
                type: "string",
                description: "Error message",
                example: "Instance not found",
              },
              error: {
                type: "string",
                description: "Error message",
                example: "INSTANCE_NOT_FOUND",
              },
            },
          },
        },
      },
    },
  },
  tags: ["message"],
};
