class ApiError extends Error {
  constructor(
    statusCode = 500,
    message = "Something Went Wrong"
  ) {
    super(message)

    this.success = false
    this.statusCode = statusCode
  }
}

export default ApiError