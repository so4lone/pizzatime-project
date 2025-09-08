import {
	Button, Checkbox, CheckboxGroup,
	CloseButton, Dialog,
	For, Portal
} from "@chakra-ui/react"
import { useState } from 'react'

const IngredientsDialog = ({ ingredients, pizza, onAddToCart }) => {
	const [selectedPizza, setSelectedPizza] = useState({})
	const [selectedIngredients, setSelectedIngredients] = useState([])

	// Запоминаем выбранные допы
	const toggleIngredient = (extra) => {
    setSelectedIngredients((prev) =>
      prev.find(e => e.id === extra.id)
        ? prev.filter(e => e.id !== extra.id)
        : [...prev, extra]
    )
  }

	// Получаем данные о выбранной пицце из PizzaCard
	const handleOpen = () => {
		setSelectedPizza({
			id: pizza.id,
			name: pizza.name,
			coast: pizza.coast,
			img: pizza.img
		})
		setSelectedIngredients([]) // Сброс выбранных допов
	}

	// Формирование выбранной пиццы + допы
	const handleAdd = () => {
		const ingredientsCoast = selectedIngredients.reduce((sum, ing) => sum + ing.coast, 0)
		const totalPrice = selectedPizza.coast + ingredientsCoast

		const orderItem = {
			...selectedPizza,
			ingredients: selectedIngredients,
			ingredientsCoast,
			totalPrice,
		}

		onAddToCart(orderItem) // добавление инфы в сart (App.js)
	}

	return (
		<Dialog.Root placement="center" size="xs">
			<Dialog.Trigger asChild>
				<Button p="10px" size={["sm", null, "md"]} onClick={handleOpen}>
					Добавить в корзину
				</Button>
			</Dialog.Trigger>
			<Portal>
				<Dialog.Backdrop />
				<Dialog.Positioner>
					<Dialog.Content>
						<Dialog.Header p="10px">
							<Dialog.Title textStyle="xl">Добавьте ингредиенты</Dialog.Title>
						</Dialog.Header>
						
						<Dialog.Body p="10px">
							<CheckboxGroup>
								<For each={ingredients}>
									{(ingredient) => 
									<Checkbox.Root 
										key={ingredient.id} 
										size="md"
										checked={selectedIngredients.some(e => e.id === ingredient.id)}
										onCheckedChange={() => toggleIngredient(ingredient)}
									>
											<Checkbox.HiddenInput />
											<Checkbox.Control />
											<Checkbox.Label textStyle="md">
												{ingredient.name} ({ingredient.coast}₽)
											</Checkbox.Label>
									</Checkbox.Root>
									}
								</For>
							</CheckboxGroup>
						</Dialog.Body>
						
						<Dialog.CloseTrigger top="0" insetEnd="-12" asChild>
              <CloseButton bg="bg" size="sm" />
            </Dialog.CloseTrigger>
						
						<Dialog.Footer p="10px">
							<Dialog.ActionTrigger asChild>
								<Button p="10px" onClick={handleAdd}>
								Продолжить
								</Button>
							</Dialog.ActionTrigger>
						</Dialog.Footer>
					
					</Dialog.Content>
				</Dialog.Positioner>
			</Portal>
		</Dialog.Root>
	)
}

export default IngredientsDialog