package archfixtures.a2.good

import org.springframework.stereotype.Component

@Component
class FooDependency

@Component
class FooUser(
    private val dependency: FooDependency,
)
