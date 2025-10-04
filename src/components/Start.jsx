export default function Start(props) {
  return (
    <>
      <h1>Quizzical</h1>
      <p>Welcome to the trivia quiz app.</p>
      <button onClick={props.startGame} className="start">
        Start quiz
      </button>

      {/* <form action="submit">
        <label>
          Easy
          <input type="radio" name="difficulty" id="difficulty" value="easy" />
        </label>

        <label>
          Medium
          <input
            type="radio"
            name="difficulty"
            id="difficulty"
            value="medium"
          />
        </label>
        <label>
          Hard
          <input type="radio" name="difficulty" id="difficulty" value="hard" />
        </label>
      </form> */}
    </>
  );
}
