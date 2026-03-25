// <!-- /*
// * File: app.js
// * Author: Bihari Regina
// * Copyright: 2026, Bihari Regina
// * Group: Szoft I
// * Date: 2026-03-25
// * Github:
// * Licenc: MIT
// */ -->

const form = document.querySelector('#form')
const weightInput = document.querySelector('#weight')
const heightInput = document.querySelector('#height')
const bmiIndex = document.querySelector('#bmiIndex')

form.addEventListener('submit', function(e) {
    e.preventDefault()

    const weight = Number(weightInput.value)
    const height = Number(heightInput.value) / 100

    const result = weight / (height * height)

    bmiIndex.value = result.toFixed(2)
})