package archfixtures.a2.good

import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Component

@Component
class FooDependency

@Component
class FooUser(
    private val dependency: FooDependency,
)

// 생성자 파라미터의 @Value 는 생성자 주입이다. -Xannotation-default-target=param-property 라 필드에도 붙지만 위반이 아니다
@Component
class FooProps(
    @Value("\${foo.limit:10}") private val limit: Int,
)
