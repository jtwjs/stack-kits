package archfixtures.a10.good

class FooPaidClient {
    fun charge(amount: Long): Long = amount
}

class FooPaidGateway(
    private val client: FooPaidClient,
) {
    fun charge(amount: Long): Long = client.charge(amount)
}

class FooService(
    private val gateway: FooPaidGateway,
) {
    fun checkout(amount: Long): Long = gateway.charge(amount)
}
