import {
  Box, Button,
  ButtonGroup,
  For, Heading,
  SimpleGrid, Steps
} from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { FaPizzaSlice } from "react-icons/fa"
import { LuCheck, LuClipboardCheck, LuShoppingCart, LuUser } from "react-icons/lu"
import Cart from './components/Cart'
import PizzaCard from './components/PizzaCard'
import { toaster, Toaster } from './components/ui/toaster'

function App() {
  // Корзина и сохранение localStorage
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  // Сохранение заполненной формы
  const [form, setForm] = useState(() => {
    const saved = localStorage.getItem('form')
    return saved ? JSON.parse(saved) : { name: '', phone: '', address: '', comment: '' }
  })

  useEffect(() => {
    localStorage.setItem('form', JSON.stringify(form))
  }, [form])

  const isFormValid = () => {
    return form.name.trim() !== '' && form.phone.trim() !== '' && form.address.trim() !== ''
  }

  const handleInputChange = (e) => {
    const {name, value} = e.target
    setForm(prev => ({...prev, [name]: value}))
  }

  const addToCart = (orderItem) => {
    setCart(prev => [...prev, orderItem])
  }

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index))
  }

  const total = cart.reduce((sum, item) => sum + item.totalPrice, 0)

  const pizzaList = [
    {
      id: 1,
      name: "Пепперони",
      coast: 500,
      img: "https://media.dodostatic.net/image/r:1875x1875/0198bf39dda97082912be8d1f3f2b233.avif",
      extra_log: [
        {
          id: 1,
          name: "Сыр моцарелла",
          coast: 50
        },
        {
          id: 2,
          name: "Острый соус",
          coast: 30
        },
        {
          id: 3,
          name: "Оливки",
          coast: 40
        },
        {
          id: 4,
          name: "Доп. пепперони",
          coast: 70
        }
      ]
    },
    {
      id: 2,
      name: "Маргарита",
      coast: 400,
      img: "https://media.dodostatic.net/image/r:1875x1875/0198bf3d788b78d491891a6da5e94bf1.avif",
      extra_log: [
        {
          id: 1,
          name: "Базилик",
          coast: 20
        },
        {
          id: 2,
          name: "Помидоры черри",
          coast: 40
        },
        {
          id: 3,
          name: "Доп. сыр",
          coast: 50
        },
        {
          id: 4,
          name: "Песто",
          coast: 30
        }
      ]
    },
    {
      id: 3,
      name: "Четыре сыра",
      coast: 550,
      img: "https://media.dodostatic.net/image/r:1875x1875/0198bf48e02377e9adc0b190c9676321.avif",
      extra_log: [
        {
          id: 1,
          name: "Горгонзола",
          coast: 60
        },
        {
          id: 2,
          name: "Чеддер",
          coast: 50
        },
        {
          id: 3,
          name: "Сливочный соус",
          coast: 30
        },
        {
          id: 4,
          name: "Грибы",
          coast: 40
        }
      ]
    },
    {
      id: 4,
      name: "Гавайская",
      coast: 480,
      img: "https://media.dodostatic.net/image/r:1875x1875/0198bf530345746e98039478001d5108.avif",
      extra_log: [
        {
          id: 1,
          name: "Доп. ананас",
          coast: 30
        },
        {
          id: 2,
          name: "Ветчина",
          coast: 50
        },
        {
          id: 3,
          name: "Острый соус",
          coast: 30
        },
        {
          id: 4,
          name: "Моцарелла",
          coast: 50
        }
      ]
    },
    {
      id: 5,
      name: "Барбекю",
      coast: 530,
      img: "https://media.dodostatic.net/image/r:584x584/0198bf2cc87a79baa946c53b634615f4.avif",
      extra_log: [
        {
          id: 1,
          name: "Курица",
          coast: 50
        },
        {
          id: 2,
          name: "Бекон",
          coast: 50
        },
        {
          id: 3,
          name: "Лук",
          coast: 20
        },
        {
          id: 4,
          name: "Соус барбекю",
          coast: 30
        }
      ]
    },
    {
      id: 6,
      name: "Вегетарианская",
      coast: 450,
      img: "https://media.dodostatic.net/image/r:1875x1875/0198bf29e76179b88bdbf2ec5527bba3.avif",
      extra_log: [
        {
          id: 1,
          name: "Баклажаны",
          coast: 40
        },
        {
          id: 2,
          name: "Цукини",
          coast: 40
        },
        {
          id: 3,
          name: "Перец болгарский",
          coast: 30
        },
        {
          id: 4,
          name: "Брокколи",
          coast: 30
        }
      ]
    },
    {
      id: 7,
      name: "Мясная",
      coast: 560,
      img: "https://media.dodostatic.net/image/r:1875x1875/0198bf3b88d5772695c7f9e557b5b196.avif",
      extra_log: [
        {
          id: 1,
          name: "Салями",
          coast: 50
        },
        {
          id: 2,
          name: "Бекон",
          coast: 50
        },
        {
          id: 3,
          name: "Курица",
          coast: 50
        },
        {
          id: 4,
          name: "Говядина",
          coast: 70
        }
      ]
    },
    {
      id: 8,
      name: "Дьябло",
      coast: 520,
      img: "https://media.dodostatic.net/image/r:1875x1875/0198bf439a007604880d0231be87cd3e.avif",
      extra_log: [
        {
          id: 1,
          name: "Халапеньо",
          coast: 30
        },
        {
          id: 2,
          name: "Острый соус",
          coast: 30
        },
        {
          id: 3,
          name: "Лук красный",
          coast: 20
        },
        {
          id: 4,
          name: "Доп. пепперони",
          coast: 70
        }
      ]
    },
    {
      id: 9,
      name: "С грибами",
      coast: 470,
      img: "https://media.dodostatic.net/image/r:1875x1875/0198c659b357718f9c77ad0dc392dadf.avif",
      extra_log: [
        {
          id: 1,
          name: "Белые грибы",
          coast: 50
        },
        {
          id: 2,
          name: "Трюфельное масло",
          coast: 60
        },
        {
          id: 3,
          name: "Шампиньоны",
          coast: 40
        },
        {
          id: 4,
          name: "Лук",
          coast: 20
        }
      ]
    },
    {
      id: 10,
      name: "С морепродуктами",
      coast: 600,
      img: "https://media.dodostatic.net/image/r:1875x1875/0198bf5147f27780a3290a82692e7a36.avif",
      extra_log: [
        {
          id: 1,
          name: "Креветки",
          coast: 80
        },
        {
          id: 2,
          name: "Кальмары",
          coast: 70
        },
        {
          id: 3,
          name: "Мидии",
          coast: 60
        },
        {
          id: 4,
          name: "Лимон",
          coast: 10
        }
      ]
    },
  ]

  // Работа со Stepper + сохранение в sessionStorage
  const [step, setStep] = useState(() => {
    const saved = sessionStorage.getItem('step')
    return saved ? JSON.parse(saved) : 0
  })

  useEffect(() => {
    sessionStorage.setItem('step', JSON.stringify(step))
  }, [step])

  const steps = [
    {
      icon: <LuShoppingCart />,
      title: "Ваш заказ",
    },
    {
      icon: <LuUser />,
      title: "Ваши данные",
    },
    {
      icon: <LuClipboardCheck />,
      title: "Подтверждение заказа",
    },
  ]

  return (
      <div className="App">
        {/* Шапка */}
        <header className='Header'>
          <FaPizzaSlice size={24}/>
          <Heading size="4xl" mr={["10px", "20px", null, "30px", "40px"]}>Pizza Time</Heading>
        </header>

        {/* Главное окно с пиццами */}
        <SimpleGrid columns={[1, 2, null, 3, 4]} w="3/4" gap="40px" mt="20px" mb="50px"> 
          <For each={pizzaList}>
            {(pizza) => <PizzaCard key={pizza.id} pizza={pizza} onAddToCart={addToCart} />}
          </For>
        </SimpleGrid>

        {/* Stepper (Корзина) */}
        <Steps.Root
          count={steps.length} 
          w="5/6" mb="40px"
          step={step}
          onStepChange={(e) => setStep(e.step)}
        >
          <Steps.List>
            {steps.map((step, index) =>(
              <Steps.Item key={index} index={index}>
                <Steps.Indicator>
                  <Steps.Status incomplete={step.icon} complete={<LuCheck />}/>
                </Steps.Indicator>
                <Steps.Separator />
              </Steps.Item>
            ))}
          </Steps.List>
    
          {steps.map((step, index) => (
            // Состояние корзины и формы передаем в Cart
            <Steps.Content key={index} index={index}>
              <Cart step={step} cart={cart} total={total} index={index} form={form} onFormChange={handleInputChange} onRemove={removeFromCart}/>
            </Steps.Content>
          ))}
          <Steps.CompletedContent>
            <Box p="4" border="1px" borderColor="orange.200" rounded="md" bg="white" boxShadow="sm">
              <Heading size="2xl">Спасибо за заказ!</Heading>
            </Box>
          </Steps.CompletedContent>
        
        {(cart.length !== 0 && step <= 2) && (
          <ButtonGroup ml="auto">
            {step > 0 && (
              <Steps.PrevTrigger asChild>
                <Button p={4} variant="surface">Назад</Button>
              </Steps.PrevTrigger>
            )}
            <Steps.NextTrigger asChild>
              {/* Работа с кнопкой NextTrigger в зависимости от step */}
              <Button 
                p={4}
                bg={step === 2 && ("orange.500")} 
                disabled={step === 1 && !isFormValid()}
                onClick={() => {
                  if (step === 2) {
                    toaster.create({
                      description: "Заказ оформлен",
                      type: "success",
                    })
                  }
                }}
              >
                {step === 2 ? "Подтвердить" : "Продолжить"}
              </Button>
            </Steps.NextTrigger> 
          </ButtonGroup>
        )}
        </Steps.Root>
        
        <Toaster />
      </div>
  );
}

export default App;
