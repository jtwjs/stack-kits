package archfixtures.a4.good

import jakarta.persistence.Entity
import jakarta.persistence.EnumType
import jakarta.persistence.Enumerated
import jakarta.persistence.Id

enum class FooStatus { ON, OFF }

// 본문 속성 · 생성자 속성 둘 다 — 실제 엔티티는 둘 중 어디에나 enum 을 둔다
@Entity
class FooEntity(
    @Id val fooId: Long,
    @Enumerated(EnumType.STRING)
    val initial: FooStatus,
) {
    @Enumerated(EnumType.STRING)
    var status: FooStatus = FooStatus.ON
}
