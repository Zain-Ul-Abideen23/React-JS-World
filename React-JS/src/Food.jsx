function Food(){
    // Inside return we need {}, to write JS but outside it, we dont

    const food1 ="Walnut";
    const food2 ="Date";

    return(
        <ul>
            <li>Hazlenut</li>
            <li>{food2}</li>
            <li>{food1.toUpperCase()}</li>
        </ul>
    ); // As we can't use variables directly so we use in {}, to use them.
}
export default Food