
import './App.css'
import { Button } from './Components/Button';
import { Box } from './Components/context/Box';
import { ThemeContextProvider } from './Components/context/ThemeContext';
import { Greet } from './Components/Greet';
import { Heading } from './Components/Heading';
import { Input } from './Components/Input';
import { Oscar } from './Components/Oscar';
import { Person } from './Components/Person';
import { PersonList } from './Components/PersonList';
import { Status } from './Components/Status';
import { Style } from './Components/Style';
import {UserContextProvider} from './Components/context/UserContext'
import { User } from './Components/context/User';
import { Counter } from './Components/Counter';
import { Private } from './Components/auth/Private';
import { Profile } from './Components/auth/Profile';
import { List } from './Components/generics/List';
import { RandomNumber } from './Components/restriction/RandomNumber';
import { Toast } from './Components/templateLiterals/Toast';
import { CustomButton } from './Components/html/Button';
import { Text } from './Components/polymorphic/Text';
function App() {
  const personName = {
    first: 'Sawali',
    last : 'Khanke'
  }
  const personList = [
  {
    first : 'Bruce',
    last : ' Wayne'
  },
  {
    first :'Clark',
    last :' Kent'
  },
  {
    first :'Princess',
    last :' Diana'
  
  }
]
  return (
    <div className="App">
      <Greet name ='Sawali'  messageCount={25} isLoggedIn={false} />
      <Person name={personName} />
      <PersonList names = {personList}/>
      <Status status ='success'/>
      <Heading>Placeholder text</Heading>
      <Oscar>
        <Heading>Oscar Goes to the Dicarpio!</Heading>
      </Oscar>
      <Greet name="Vishwas" isLoggedIn={false} />
      <Button handleClick={(event,id)=>{
        console.log('Button Clicked!',event,id)
      }}
      />
      <Input value='' handleChange={(event) => console.log(event)}/>
      <Style style={{border: '1px solid black', padding: '1rem'}}/>
      <ThemeContextProvider>
        <Box/>
      </ThemeContextProvider>
      <UserContextProvider>
        <User />
      </UserContextProvider>

      <Counter/>
      <Private isLoggedIn= {true} Component={Profile}/>

      <List items={['Sawali', 'Khanke', 'Vishwas']} onClick = {(item) => console.log(item)} />
        <RandomNumber value={10} isPositive />
        <Toast position ='center' />  
         <CustomButton variant="primary" onClick={() => console.log('Clicked')}>
             Primary Button
            </CustomButton>

            <CustomButton variant="secondary" onClick={() => alert('Secondary clicked')}>
  Secondary Button
</CustomButton>

<Text size="sm" color="primary">Hello World</Text>

// Render as h1
<Text as="h1" size="lg" color="secondary">Heading</Text>

<Text as="button" size="md" color="primary" onClick={() => alert("Clicked!")}>
  Click Me
</Text>


    </div>
  )
}

export default App;
