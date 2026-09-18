package com.gym.backend.controller

import com.gym.backend.entity.Membership
import com.gym.backend.repository.MembershipRepository
import com.gym.backend.repository.UserRepository
import org.springframework.http.ResponseEntity
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.web.bind.annotation.*
import java.time.LocalDate

@RestController
@RequestMapping("/api/membership")
class MembershipController(
    private val membershipRepository: MembershipRepository,
    private val userRepository: UserRepository
) {

    @GetMapping("/info")
    fun getMembershipInfo(): ResponseEntity<*> {
        val authentication = SecurityContextHolder.getContext().authentication
        val username = authentication.name
        
        val user = userRepository.findByUsername(username).orElse(null)
            ?: return ResponseEntity.badRequest().body("User not found")
            
        val memberships = membershipRepository.findByUserIdAndStatus(user.id!!, "ACTIVE")
        
        if (memberships.isEmpty()) {
            return ResponseEntity.ok(mapOf("message" to "No active membership found"))
        }
        
        val activeMembership = memberships.first()
        return ResponseEntity.ok(
            mapOf(
                "package" to activeMembership.gymPackage.name,
                "startDate" to activeMembership.startDate,
                "endDate" to activeMembership.endDate,
                "status" to activeMembership.status
            )
        )
    }
}
