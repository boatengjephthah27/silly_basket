# ANYTHING REACT

## component

- smallest reusable part/piece of a UI

### eg.

```
    const card = () => {
        return <div> I am a card</div>
    }
```

## Props

- deals with how data flows into our components

### eg.

```
    const card = ({details}) => {
        return <div>
            <p> {details.name} </p>
            <p> {details.price} </p>
        </div>
    }
```

#### Types of props

- Primitive
- default values
- array
- object
- function
- chidren
- prop drilling
- destructuring

### Events

- onClick -
- onSubmit
- onChange
- onFocus
- onBlur
- onMouseEnter
- onMouseLeave
- onKeyDown
- onKeyUp

##

- useState
- useEffect
- useRef
- useContext
- useReducer
