import {
	Box, Button,
	Card,
	Field,
	Flex,
	Group,
	Heading, Image,
	Input,
	Separator, Text,
	Textarea,
	VStack
} from '@chakra-ui/react'
import { withMask } from 'use-mask-input'

const Cart = ({ cart, total, onRemove, step, index, form, onFormChange }) => {
	// Корзина пустa
	if (cart.length === 0) {
		return (
			<Box p="4" border="1px" borderColor="orange.200" rounded="md" bg="white" boxShadow="sm">
				<Heading size={["xl", "2xl"]}>Корзина пуста</Heading>
				<Separator my="4" />
				<Flex justify="space-between" align="center">
					<Text fontWeight="bold" textStyle="xl">Итого:</Text>
					<Text textStyle="xl" fontWeight="extrabold" color="orange.500">
						{total}₽
					</Text>
				</Flex>
			</Box>
		)
	}

	// Работа со Stepper (case - шаг Stepper)
	switch (index) {
		case 0: 
			return (
				<Box p="4" border="1px" borderColor="orange.200" rounded="md" bg="white" boxShadow="sm">
					<Heading size={["xl", "2xl"]} mb="5">{step.title}</Heading>
					<VStack align="stretch" gap={["10", null, "3"]}>
						{cart.map((item, index) => (
							<Card.Root key={index} size="sm" border="none" flexDirection={[null, null, "row"]}>
								<Image w="120px" h="120px" src={item.img} />

								<Card.Body ml="10px">
									<Card.Title textStyle="xl">{item.name}</Card.Title>

									<Text textStyle="lg" color="gray.500" letterSpacing="tight" fontWeight="medium">
										Допы: {item.ingredients.map(e => `${e.name} (+${e.coast}₽)`).join(', ') || 'нет'}
									</Text>

									<Text textStyle="lg" letterSpacing="tight" fontWeight="bold" mb="2" mt="2">{item.totalPrice}₽</Text>
								</Card.Body>
								<Card.Footer>
									<Button size="sm" bg="red.600" w="80px" ml="10px" onClick={() => onRemove(index)}>
										Удалить
									</Button>
								</Card.Footer>
							</Card.Root>
						))}
					</VStack>

					<Separator my="4" />

					<Flex justify="space-between" align="center">
						<Text fontWeight="bold" textStyle="xl">Итого:</Text>
						<Text textStyle="xl" fontWeight="extrabold" color="orange.500">
							{total}₽
						</Text>
					</Flex>
				</Box>
			)
		case 1:
			return (
				<Box p="4" border="1px" borderColor="orange.200" rounded="md" bg="white" boxShadow="sm">
					<Heading size={["xl", "2xl"]} mb="4">{step.title}</Heading>
					<VStack align="stretch" gap={["7", null, "5"]}>
						<Field.Root required invalid={form.name === ''}>
							<Field.Label textStyle="md">
								Имя <Field.RequiredIndicator />
							</Field.Label>
							<Input 
								p={2} 
								placeholder="Введите ваше имя"
								name="name"
								value={form.name}
								onChange={onFormChange}
							/>
							<Field.ErrorText>Так как зовут-то тебя?</Field.ErrorText>
						</Field.Root>
						<Field.Root required invalid={form.phone === ''}>
							<Field.Label textStyle="md">
								Телефон <Field.RequiredIndicator />
							</Field.Label>
							<Input 
								p={2} 
								placeholder="+7(999)999-99-99" 
								ref={withMask("+7(999)999-99-99")}
								name="phone"
								value={form.phone}
								onChange={onFormChange} 
							/>
							<Field.ErrorText>Телефончик нужен</Field.ErrorText>
						</Field.Root>
						<Field.Root required invalid={form.address === ''}>
							<Field.Label textStyle="md">
								Адрес доставки <Field.RequiredIndicator />
							</Field.Label>
							<Input 
								p={2} 
								placeholder="Введите ваш адрес" 
								name="address"
								value={form.address}
								onChange={onFormChange}
							/>
							<Field.ErrorText>А куда везти то?</Field.ErrorText>
						</Field.Root>
						<Field.Root>
							<Field.Label textStyle="md">Комментарий к заказу</Field.Label>
							<Textarea 
								p={2} 
								placeholder='Оставить у двери, ...'
								name='comment'
								value={form.comment}
								onChange={onFormChange}
							/>
						</Field.Root>
					</VStack>
					<Separator my="4" />
					<Flex justify="space-between" align="center">
						<Text fontWeight="bold" textStyle="xl">Итого:</Text>
						<Text textStyle="xl" fontWeight="extrabold" color="orange.500">
							{total}₽
						</Text>
					</Flex>
				</Box>
			)
		case 2:
			return (
				<Box p="4" border="1px" borderColor="orange.200" rounded="md" bg="white" boxShadow="sm">
					<Heading size={["xl", "2xl"]} mb="4">{step.title}</Heading>
					<VStack align="stretch" gap={["5", "3"]} mt="3" ml="2">
						<Group textStyle={["md", "lg"]} orientation={["vertical", "horizontal"]} align="stretch">
							<Text fontWeight="semibold">Имя:</Text>
							<Text fontWeight="medium">{form.name}</Text>
						</Group>
						<Group textStyle={["md", "lg"]} orientation={["vertical", "horizontal"]} align="stretch">
							<Text fontWeight="semibold">Телефон:</Text>
							<Text fontWeight="medium">{form.phone}</Text>
						</Group>
						<Group textStyle={["md", "lg"]} orientation={["vertical", "horizontal"]} align="stretch">
							<Text fontWeight="semibold">Адрес:</Text>
							<Text fontWeight="medium">{form.address}</Text>
						</Group>
						<Group textStyle={["md", "lg"]} orientation={["vertical", "horizontal"]} align="stretch">
							<Text fontWeight="semibold">Комментарий:</Text>
							<Text fontWeight="medium">{form.comment}</Text>
						</Group>
					</VStack>

					<Separator my="3" />

					<VStack align="stretch" gap={["10", null, "3"]}>
						{cart.map((item, index) => (
							<Card.Root key={index} size="sm" border="none" flexDirection={[null, null, "row"]}>
								<Image w="100px" h="100px" src={item.img} />

								<Card.Body ml="10px">
									<Card.Title textStyle="lg">{item.name}</Card.Title>

									<Text textStyle="md" color="gray.500" letterSpacing="tight" fontWeight="medium">
										Допы: {item.ingredients.map(e => `${e.name} (+${e.coast}₽)`).join(', ') || 'нет'}
									</Text>

									<Text textStyle="md" letterSpacing="tight" fontWeight="bold" mt="2">{item.totalPrice}₽</Text>
								</Card.Body>
							</Card.Root>
						))}
					</VStack>

					<Separator my="3" />
					<Flex justify="space-between" align="center">
						<Text fontWeight="bold" textStyle="xl">Итого:</Text>
						<Text textStyle="xl" fontWeight="extrabold" color="orange.500">
							{total}₽
						</Text>
					</Flex>
				</Box>
			)
		default:
			return 0
	}
}

export default Cart