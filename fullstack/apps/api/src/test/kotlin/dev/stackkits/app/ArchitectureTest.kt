package dev.stackkits.app

import com.tngtech.archunit.core.importer.ImportOption
import com.tngtech.archunit.junit.AnalyzeClasses
import com.tngtech.archunit.junit.ArchTest
import com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses

// 레이어 규칙은 문서가 아니라 테스트로 지킨다
@AnalyzeClasses(packages = ["dev.stackkits.app"], importOptions = [ImportOption.DoNotIncludeTests::class])
class ArchitectureTest {
    @ArchTest
    val controllersDoNotUseRepositories = // 컨트롤러는 리포지토리를 직접 쓰지 않는다
        noClasses()
            .that()
            .haveSimpleNameEndingWith("Controller")
            .should()
            .dependOnClassesThat()
            .haveSimpleNameEndingWith("Repository")
            .allowEmptyShould(true) // 예시 도메인을 지워 대상 클래스가 0개여도 실패하지 않게

    @ArchTest
    val servicesDoNotDependOnWeb = // 서비스는 웹 계층에 의존하지 않는다
        noClasses()
            .that()
            .haveSimpleNameEndingWith("Service")
            .should()
            .dependOnClassesThat()
            .resideInAPackage("org.springframework.web..")
            .allowEmptyShould(true)

    // allowEmptyShould 를 두지 않는다 — domain 클래스가 0개면 규칙이 깨져도 빨강이 날 자리가 없다(예시: article/domain)
    @ArchTest
    val domainIsPure = // domain 패키지는 Spring · JPA 를 모른다 — 규칙 계산(decide)은 순수 함수로 남긴다
        noClasses()
            .that()
            .resideInAPackage("..domain..")
            .should()
            .dependOnClassesThat()
            .resideInAnyPackage("org.springframework..", "jakarta.persistence..")
}
