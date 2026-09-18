package com.gym.backend.dto

import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size

data class LoginRequest(
    @field:NotBlank
    val username: String,

    @field:NotBlank
    val password: String
)

data class JwtResponse(
    val token: String,
    val id: Long,
    val username: String,
    val email: String,
    val roles: List<String>
)

data class SignupRequest(
    @field:NotBlank
    @field:Size(min = 3, max = 20)
    val username: String,

    @field:NotBlank
    @field:Size(max = 50)
    @field:Email
    val email: String,
    
    @field:NotBlank
    val fullName: String,
    
    val phone: String?,

    val role: String?,

    @field:NotBlank
    @field:Size(min = 6, max = 40)
    val password: String
)

data class MessageResponse(
    val message: String
)
