package com.gym.backend.controller

import com.gym.backend.dto.JwtResponse
import com.gym.backend.dto.LoginRequest
import com.gym.backend.dto.MessageResponse
import com.gym.backend.dto.SignupRequest
import com.gym.backend.entity.Role
import com.gym.backend.entity.User
import com.gym.backend.repository.RoleRepository
import com.gym.backend.repository.UserRepository
import com.gym.backend.security.JwtUtils
import jakarta.validation.Valid
import org.springframework.http.ResponseEntity
import org.springframework.security.authentication.AuthenticationManager
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.web.bind.annotation.*

@CrossOrigin(origins = ["*"], maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
class AuthController(
    private val authenticationManager: AuthenticationManager,
    private val userRepository: UserRepository,
    private val roleRepository: RoleRepository,
    private val encoder: PasswordEncoder,
    private val jwtUtils: JwtUtils
) {

    @PostMapping("/login")
    fun authenticateUser(@Valid @RequestBody loginRequest: LoginRequest): ResponseEntity<*> {
        val authentication = authenticationManager.authenticate(
            UsernamePasswordAuthenticationToken(loginRequest.username, loginRequest.password)
        )

        SecurityContextHolder.getContext().authentication = authentication
        val jwt = jwtUtils.generateJwtToken(authentication)

        val userDetails = authentication.principal as org.springframework.security.core.userdetails.User
        val user = userRepository.findByUsername(userDetails.username).get()
        
        val roles = userDetails.authorities.map { it.authority }

        return ResponseEntity.ok(
            JwtResponse(
                jwt,
                user.id!!,
                user.username,
                user.email ?: "",
                roles
            )
        )
    }

    @PostMapping("/register")
    fun registerUser(@Valid @RequestBody signUpRequest: SignupRequest): ResponseEntity<*> {
        if (userRepository.findByUsername(signUpRequest.username).isPresent) {
            return ResponseEntity
                .badRequest()
                .body(MessageResponse("Error: Username is already taken!"))
        }

        if (userRepository.findByEmail(signUpRequest.email).isPresent) {
            return ResponseEntity
                .badRequest()
                .body(MessageResponse("Error: Email is already in use!"))
        }

        val user = User(
            username = signUpRequest.username,
            email = signUpRequest.email,
            password = encoder.encode(signUpRequest.password),
            fullName = signUpRequest.fullName,
            phone = signUpRequest.phone
        )

        val strRole = signUpRequest.role
        val roleName = if (strRole.isNullOrBlank()) "MEMBER" else strRole.uppercase()
        val role: Role = roleRepository.findByName(roleName)
            .orElseThrow { RuntimeException("Error: Role is not found.") }

        user.role = role
        userRepository.save(user)

        return ResponseEntity.ok(MessageResponse("User registered successfully!"))
    }
}
