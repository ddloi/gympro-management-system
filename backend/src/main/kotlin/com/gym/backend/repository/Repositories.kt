package com.gym.backend.repository

import com.gym.backend.entity.*
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.Optional

@Repository
interface UserRepository : JpaRepository<User, Long> {
    fun findByUsername(username: String): Optional<User>
    fun findByEmail(email: String): Optional<User>
    fun findByRfidTag(rfidTag: String): Optional<User>
}

@Repository
interface RoleRepository : JpaRepository<Role, Long> {
    fun findByName(name: String): Optional<Role>
}

@Repository
interface BranchRepository : JpaRepository<Branch, Long>

@Repository
interface PackageRepository : JpaRepository<Package, Long>

@Repository
interface MembershipRepository : JpaRepository<Membership, Long> {
    fun findByUserIdAndStatus(userId: Long, status: String): List<Membership>
}

@Repository
interface CheckInRepository : JpaRepository<CheckIn, Long>
