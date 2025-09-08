import { Card, Image, Text } from '@chakra-ui/react'
import IngredientsDialog from './IngredientsDialog'

const PizzaCard = ({ pizza, onAddToCart }) => {
	return (
		<Card.Root overflow="hidden" border="none">
			<Image src = {pizza.img}/>
			<Card.Body gap="1">
				<Card.Title textStyle={["xl", "md", "xl", "2xl"]}>{pizza.name}</Card.Title>
				<Text textStyle="xl" letterSpacing="tight" fontWeight="medium" mb="2">{pizza.coast}₽</Text>
			</Card.Body>
			<Card.Footer>
				<IngredientsDialog ingredients={pizza.extra_log} pizza={pizza} onAddToCart={onAddToCart}/>
			</Card.Footer>
		</Card.Root>
	)
}

export default PizzaCard