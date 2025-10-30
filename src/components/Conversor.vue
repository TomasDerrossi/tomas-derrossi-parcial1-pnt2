<template>
    <section class="card">
        <div class="card-header">
            <h3>CONVERSOR DE TEMPERATURA</h3>
            <div class="input-container">
                <label for="tempCelsius">Temperatura en Celsius:</label>
                <input type="number" id="tempCelsius" v-model="celsius" placeholder="Ingrese temperatura en °C">
            </div>
        </div>

        <div class="card-body">
            <div class="resultados">
                <p :class="temperaturaClass">
                    Fahrenheit: {{ fahrenheit }}°F
                </p>
                <p :class="temperaturaClass">
                    Kelvin: {{ kelvin }}K
                </p>
            </div>
        </div>
        
    </section>
</template>

<script>
export default {
  data() {
    return {
      celsius: 0
    }
  },
  computed: {
    fahrenheit() {
      return (this.celsius * 9/5 + 32)
    },
    kelvin() {
      return (Number(this.celsius) + 273.15)
    },
    temperaturaClass() {
      const temp = Number(this.celsius)
      if (temp <= 0) return 'fria'
      if (temp > 0 && temp < 15) return 'templada'
      return 'caliente'
    }
  }
}

</script>

<style scoped>
.card-header {
    background-color: rgb(32, 255, 2);
    color: rgb(0, 0, 0);
}
.fria {
  color: blue;
}

.templada {
  color: magenta;
}

.caliente {
  color: red;
}
</style>