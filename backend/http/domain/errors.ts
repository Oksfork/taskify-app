export class AppError extends Error {
    statusCode: number;
    code: string;
    constructor(message: string, statusCode: number, code: string) {
      super(message);
      this.statusCode = statusCode;
      this.code = code;
      this.name = 'AppError';
    }
  }
  
  export class BadRequestError extends AppError {
    constructor(message = 'Bad request', code = 'BAD_REQUEST') {
      super(message, 400, code);
      this.name = 'BadRequestError';
    }
  }
  
  export class UnauthorizedError extends AppError {
    constructor(message = 'Unauthorized', code = 'UNAUTHORIZED') {
      super(message, 401, code);
      this.name = 'UnauthorizedError';
    }
  }
  
  export class ForbiddenError extends AppError {
    constructor(message = 'Forbidden', code = 'FORBIDDEN') {
      super(message, 403, code);
      this.name = 'ForbiddenError';
    }
  }
  
  export class NotFoundError extends AppError {
    constructor(message = 'Resource not found', code = 'NOT_FOUND') {
      super(message, 404, code);
      this.name = 'NotFoundError';
    }
  }
  
  export class ConflictError extends AppError {
    constructor(message = 'Conflict', code = 'CONFLICT') {
      super(message, 409, code);
      this.name = 'ConflictError';
    }
  }
  