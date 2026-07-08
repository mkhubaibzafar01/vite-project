function Student({ name, age, city, image }) {
    function handleClick() {
        alert('Hello ' + name)
    }
    return (
        <>
        <div className="card">
        <img src={image} alt="Student"></img>
        <h2>{name}</h2>
        <p>{age}</p>
        <p>{city}</p>
        <button onClick={handleClick}>View Profile</button>
      </div>
        </>
    )
}

export default Student;