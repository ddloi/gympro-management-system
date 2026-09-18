package com.gym.backend.entity

import jakarta.persistence.*
import org.springframework.data.annotation.CreatedDate
import org.springframework.data.annotation.LastModifiedDate
import org.springframework.data.jpa.domain.support.AuditingEntityListener
import java.time.LocalDate
import java.time.LocalDateTime

@Entity
@Table(name = "packages")
class Package(
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,
    
    var name: String,
    var description: String? = null,
    
    @Column(name = "duration_days")
    var durationDays: Int,
    
    var price: Double,
    var type: String = "CLASSIC"
)

@Entity
@Table(name = "memberships")
@EntityListeners(AuditingEntityListener::class)
class Membership(
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    var user: User,
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "package_id")
    var gymPackage: Package,
    
    @Column(name = "start_date")
    var startDate: LocalDate,
    
    @Column(name = "end_date")
    var endDate: LocalDate,
    
    var status: String = "ACTIVE",
    
    @CreatedDate
    @Column(name = "created_at", updatable = false)
    var createdAt: LocalDateTime? = null,
    
    @LastModifiedDate
    @Column(name = "updated_at")
    var updatedAt: LocalDateTime? = null
)

@Entity
@Table(name = "cards")
class Card(
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "membership_id")
    var membership: Membership,
    
    @Column(name = "rfid_code", unique = true)
    var rfidCode: String? = null,
    
    var status: String = "ACTIVE",
    
    @CreatedDate
    @Column(name = "issued_at", updatable = false)
    var issuedAt: LocalDateTime? = null
)

@Entity
@Table(name = "check_ins")
class CheckIn(
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    var user: User,
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "branch_id")
    var branch: Branch,
    
    @CreatedDate
    @Column(name = "check_in_time", updatable = false)
    var checkInTime: LocalDateTime? = null,
    
    @Column(name = "check_out_time")
    var checkOutTime: LocalDateTime? = null,
    
    var method: String = "QR",
    var status: String = "SUCCESS"
)
