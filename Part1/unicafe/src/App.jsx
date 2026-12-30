import { useState } from 'react'

const Header = ({ text }) => {
  return <h1>
    {text}
  </h1>
}

const Button = ({ onClick, text }) => {
  return <button onClick={onClick}>{text}</button>
}

const Rating = ({ onClick }) => {
  return <div>
    <Button onClick={onClick('good')} text='good' />
    <Button onClick={onClick('neutral')} text='neutral' />
    <Button onClick={onClick('bad')} text='bad' />
  </div>
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const onClickRating = (rate) => {
    const rating = () => {
      if (rate == 'good') setGood(good+1);
      if (rate == 'neutral') setNeutral(neutral+1);
      if (rate == 'bad') setBad(bad+1);
    }

    return rating
  }

  console.log(good, neutral, bad)

  return (
    <div>
      <Header text={"Give Feedback"} />
      <Rating onClick={onClickRating} />
      <Header text={"Statistics"} /> 
      <p>good {good}</p>
      <p>neutral {neutral}</p>
      <p>bad {bad}</p>
    </div>
  )
}

export default App