package com.jansahayak.dto;

public class ApiResponse<T> {
    private boolean success;
    private String message;
    private String token;
    private T data;

    public ApiResponse() {}
    public ApiResponse(boolean success, String message) {
        this.success = success;
        this.message = message;
    }
    public ApiResponse(boolean success, String message, T data) {
        this.success = success;
        this.message = message;
        this.data = data;
    }
    public ApiResponse(boolean success, String message, String token, T data) {
        this.success = success;
        this.message = message;
        this.token = token;
        this.data = data;
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public T getData() { return data; }
    public void setData(T data) { this.data = data; }
}
