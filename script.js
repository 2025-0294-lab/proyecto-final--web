
// ==========================================
// CODELAB - LABORATORIO DE EJERCICIOS
// 30 ejercicios de programación en JavaScript
// ==========================================

// LISTA DE EJERCICIOS

const E = [
    [1, "Cálculo del salario con horas extras", "Condicionales", "Calcula el salario y las horas extras.", ["Horas trabajadas", "Tarifa por hora"]],
    [2, "Descuento escalonado del sueldo", "Condicionales", "Calcula el descuento según el sueldo.", ["Sueldo"]],
    [3, "Descuento según el monto", "Condicionales", "Aplica un descuento dependiendo del monto.", ["Monto"]],
    [4, "Segundos restantes para un minuto", "Procesos", "Convierte segundos en minutos y segundos.", ["Tiempo en segundos"]],
    [5, "Conversión de minutos a días y horas", "Procesos", "Convierte minutos en días y horas.", ["Tiempo en minutos"]],
    [6, "Suma de los primeros N naturales", "Ciclos", "Suma los números naturales desde 1 hasta N.", ["Valor de N"]],
    [7, "Suma de salarios de trabajadores", "Ciclos", "Calcula los salarios de varios trabajadores.", ["Cantidad de trabajadores"]],
    [8, "Salario de un trabajador", "Procesos", "Calcula el salario de un trabajador.", ["Horas trabajadas", "Tarifa por hora"]],
    [9, "Análisis de notas de un estudiante", "Ciclos", "Cuenta notas aprobadas y desaprobadas.", ["Notas separadas por coma"]],
    [10, "Suma de los dígitos", "Matemática", "Suma los dígitos de un número.", ["Número entero"]],
    [11, "Factura con IVA y descuento", "Procesos", "Calcula venta, IVA y descuento.", ["Precio por artículo", "Cantidad de artículos"]],
    [12, "Clasificación de 50 números", "Ciclos", "Clasifica números pares, impares y signos.", ["50 números separados por coma"]],
    [13, "Cálculo del factorial", "Matemática", "Calcula el factorial de un número.", ["Número"]],
    [14, "Media de 100 números", "Ciclos", "Calcula la media de 100 valores.", ["100 números separados por coma"]],
    [15, "Suma y producto de números pares", "Matemática", "Calcula suma y producto de pares del 20 al 400.", []],
    [18, "Primera vocal ingresada", "Ciclos", "Busca la primera vocal ingresada.", ["Caracteres separados por coma"]],
    [19, "Detección de parte fraccionaria", "Condicionales", "Determina si un número tiene decimales.", ["Número decimal"]],
    [20, "Ecuación cuadrática", "Matemática", "Calcula las raíces de una ecuación cuadrática.", ["Coeficiente a", "Coeficiente b", "Coeficiente c"]],
    [21, "Operaciones durante 10 procesos", "Ciclos", "Realiza cuatro operaciones durante 10 procesos.", ["Primeros números separados por coma", "Segundos números separados por coma"]],
    [22, "Cubo y raíz cuadrada repetitivos", "Ciclos", "Calcula cubo y raíz hasta ingresar 0.", ["Números separados por coma (finaliza con 0)"]],
    [23, "Operaciones hasta ingresar cero", "Ciclos", "Realiza operaciones hasta ingresar cero.", ["Primeros números separados por coma", "Segundos números separados por coma"]],
    [24, "Área de un triángulo", "Matemática", "Calcula el área mediante la fórmula de Herón.", ["Lado A", "Lado B", "Lado C"]],
    [25, "Hipotenusa de un triángulo", "Matemática", "Calcula la hipotenusa usando Pitágoras.", ["Cateto A", "Cateto B"]],
    [26, "Círculo y esfera", "Matemática", "Calcula longitud, área y volumen.", ["Radio"]],
    [27, "Pagos de un restaurante", "Ciclos", "Procesa 130 consumos y aplica descuentos.", ["130 consumos separados por coma"]],
    [28, "Suma desde el número 8 hasta N", "Ciclos", "Suma los números desde 8 hasta N.", ["Número final N"]],
    [29, "Control de egresos de caja", "Ciclos", "Registra egresos hasta ingresar -1.", ["Egresos separados por coma (finaliza con -1)"]],
    [30, "Promedio de dos notas", "Condicionales", "Calcula el promedio y determina si está aprobado.", ["Primera nota", "Segunda nota"]],
    [31, "Clasificación por deporte", "Ciclos", "Cuenta las preferencias deportivas de 10 personas.", ["10 deportes separados por coma"]],
    [32, "Control de acceso a la fiesta", "Condicionales", "Verifica cinco claves en orden.", ["Clave 1", "Clave 2", "Clave 3", "Clave 4", "Clave 5"]]
];

// ==========================================
// VARIABLES PRINCIPALES
// ==========================================

const $ = id => document.getElementById(id);

let selected = null;
let filter = "Todos";

// ==========================================
// MOSTRAR LOS EJERCICIOS
// ==========================================

function render() {

    let q = $("search").value.toLowerCase();

    let list = E.filter(e =>
        (filter === "Todos" || e[2] === filter) &&
        (`${e[0]} ${e[1]} ${e[3]}`).toLowerCase().includes(q)
    );

    $("count").textContent = list.length + " ejercicios";

    $("grid").innerHTML = list.map(e => `
        <button class="exercise ${selected === e[0] ? 'selected' : ''}"
                data-id="${e[0]}">

            <div class="ex-top">
                <span class="number">
                    EJ. ${String(e[0]).padStart(2, "0")}
                </span>

                <span class="tag">${e[2]}</span>
            </div>

            <strong>${e[1]}</strong>
            <p>${e[3]}</p>

        </button>
    `).join("");

    document.querySelectorAll(".exercise").forEach(b => {
        b.onclick = () => choose(+b.dataset.id);
    });
}

// ==========================================
// SELECCIONAR UN EJERCICIO
// ==========================================

function choose(id) {

    selected = id;

    let e = E.find(x => x[0] === id);

    $("formTitle").textContent =
        `Ejercicio ${String(id).padStart(2, "0")} · ${e[1]}`;

    $("formDesc").textContent = e[3];

    $("result").className = "result";

    $("result").innerHTML = `
        <span class="placeholder">
            Esperando ejecución...
            Introduce los datos y pulsa Ejecutar.
        </span>
    `;

    let fields = e[4];

    if (!fields.length) {

        $("formArea").innerHTML = `
            <div class="empty">
                <b>Este ejercicio no requiere datos de entrada.</b>
                Puedes ejecutar el algoritmo directamente.
            </div>

            <div class="actions">
                <button class="btn primary" id="run">
                    ▶ Ejecutar ejercicio
                </button>
            </div>
        `;

    } else {

        $("formArea").innerHTML = `
            <div class="fields">

                ${fields.map((f, i) => `
                    <div class="field ${fields.length === 1 ? 'full' : ''}">
                        <label>${f}</label>

                        <input id="v${i}"
                            ${[9,12,14,18,21,22,23,27,29,31].includes(id)
                                ? 'type="text"'
                                : 'type="number" step="any"'
                            }
                            placeholder="${[9,12,14,18,21,22,23,27,29,31].includes(id)
                                ? 'Separar los valores con comas'
                                : 'Escribe ' + f.toLowerCase()
                            }">
                    </div>
                `).join("")}

            </div>

            <div class="actions">
                <button class="btn primary" id="run">
                    ▶ Ejecutar ejercicio
                </button>

                <button class="btn secondary" id="clear">
                    Limpiar
                </button>
            </div>
        `;

        $("clear").onclick = () => {

            fields.forEach((_, i) => {
                $("v" + i).value = "";
            });

            $("result").className = "result";

            $("result").innerHTML =
                '<span class="placeholder">Campos limpiados.</span>';
        };
    }

    $("run").onclick = () => execute(id);

    render();

    $("workspace").scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

// ==========================================
// OBTENER DATOS
// ==========================================

function values() {

    let e = E.find(x => x[0] === selected);

    return e[4].map((_, i) =>
        $("v" + i)?.value.trim() ?? ""
    );
}

// VALIDAR NÚMEROS

function num(v, name) {

    let n = Number(v);

    if (v === "" || !Number.isFinite(n)) {
        throw Error(`Ingresa un valor válido para: ${name}.`);
    }

    return n;
}

// CONVERTIR TEXTO EN ARREGLO NUMÉRICO

function arr(v, name, count) {

    let parts = v.split(",").map(x => x.trim());

    if (parts.some(x => x === "")) {
        throw Error(`Revisa la lista de ${name}.`);
    }

    let a = parts.map(Number);

    if (a.some(x => !Number.isFinite(x))) {
        throw Error(`Utiliza números válidos en ${name}.`);
    }

    if (count && a.length !== count) {
        throw Error(`Debes ingresar exactamente ${count} valores en ${name}.`);
    }

    return a;
}

// FORMATO DE RESULTADOS

function fmt(n) {

    return Number(n.toFixed(4)).toLocaleString("es-DO", {
        maximumFractionDigits: 4
    });
}

// MOSTRAR RESULTADOS

function show(rows) {

    $("result").className = "result success";

    $("result").innerHTML = rows.map(([k, v]) => `
        <div class="resultline">
            <span>${k}</span>
            <b>${v}</b>
        </div>
    `).join("");
}

// ==========================================
// EJECUTAR LOS 30 EJERCICIOS
// ==========================================

function execute(id) {

    try {

        let v = values();

        let n = i => num(
            v[i],
            E.find(x => x[0] === id)[4][i]
        );

        let r = [];

        switch (id) {

            // EJERCICIO 1
            case 1: {

                let h = n(0);
                let t = n(1);

                if (h < 0 || t < 0)
                    throw Error("Las horas y la tarifa no pueden ser negativas.");

                let extra = Math.max(0, h - 40);

                r = [
                    ["Horas normales", fmt(Math.min(h, 40))],
                    ["Horas extras", fmt(extra)],
                    ["Salario total", fmt(Math.min(h, 40) * t + extra * t * 1.5)]
                ];

                break;
            }

            // EJERCICIO 2
            case 2: {

                let s = n(0);

                if (s < 0)
                    throw Error("El sueldo no puede ser negativo.");

                let d = s <= 1000
                    ? s * .10
                    : s <= 2000
                        ? 100 + (s - 1000) * .05
                        : 150 + (s - 2000) * .03;

                r = [
                    ["Sueldo bruto", fmt(s)],
                    ["Descuento", fmt(d)],
                    ["Sueldo neto", fmt(s - d)]
                ];

                break;
            }

            // EJERCICIO 3
            case 3: {

                let m = n(0);

                if (m < 0)
                    throw Error("El monto no puede ser negativo.");

                let d = m > 100 ? m * .10 : m * .02;

                r = [
                    ["Monto", fmt(m)],
                    ["Porcentaje aplicado", m > 100 ? "10%" : "2%"],
                    ["Descuento", fmt(d)],
                    ["Total después del descuento", fmt(m - d)]
                ];

                break;
            }

            // EJERCICIO 4
            case 4: {

                let s = n(0);

                if (s < 0)
                    throw Error("El tiempo debe ser positivo.");

                r = [
                    ["Minutos completos", Math.floor(s / 60)],
                    ["Segundos restantes del minuto", s % 60],
                    ["Para completar el siguiente minuto",
                        s % 60 === 0 ? 0 : 60 - s % 60]
                ];

                break;
            }

            // EJERCICIO 5
            case 5: {

                let t = n(0);

                if (t < 0)
                    throw Error("El tiempo no puede ser negativo.");

                r = [
                    ["Días", Math.floor(t / 1440)],
                    ["Horas", Math.floor(t % 1440 / 60)],
                    ["Minutos", t % 60]
                ];

                break;
            }

            // EJERCICIO 6
            case 6: {

                let x = n(0);

                if (!Number.isInteger(x) || x < 0 || x > 1000000)
                    throw Error("N debe ser un entero entre 0 y 1,000,000.");

                r = [
                    ["Suma de 1 hasta " + x, fmt(x * (x + 1) / 2)]
                ];

                break;
            }

            // EJERCICIO 7
            case 7: {

                let c = n(0);

                if (!Number.isInteger(c) || c < 1 || c > 100)
                    throw Error("Ingresa entre 1 y 100 trabajadores.");

                let total = 0;
                let detail = [];

                for (let i = 1; i <= c; i++) {

                    let h = num(
                        prompt(`Trabajador ${i}: horas trabajadas`),
                        "horas"
                    );

                    let t = num(
                        prompt(`Trabajador ${i}: tarifa por hora`),
                        "tarifa"
                    );

                    if (h < 0 || t < 0)
                        throw Error("Horas y tarifa no pueden ser negativas.");

                    let s = Math.min(h, 40) * t +
                        Math.max(0, h - 40) * t * 1.5;

                    total += s;

                    detail.push([
                        `Salario trabajador ${i}`,
                        fmt(s)
                    ]);
                }

                r = [
                    ...detail,
                    ["Suma total de salarios", fmt(total)]
                ];

                break;
            }

            // EJERCICIO 8
            case 8: {

                let h = n(0);
                let t = n(1);

                if (h < 0 || t < 0)
                    throw Error("Los valores no pueden ser negativos.");

                r = [
                    ["Salario", fmt(h * t)]
                ];

                break;
            }

            // EJERCICIO 9
            case 9: {

                let a = arr(v[0], "notas");

                if (!a.length || a.some(x => x < 0 || x >= 20))
                    throw Error("Las notas deben estar entre 0 y menos de 20.");

                let ap = a.filter(x => x > 10.5);
                let de = a.filter(x => x <= 10.5);

                r = [
                    ["Notas aprobadas", ap.length],
                    ["Notas desaprobadas", de.length],
                    ["Promedio general",
                        fmt(a.reduce((s, x) => s + x, 0) / a.length)],
                    ["Promedio de aprobadas",
                        ap.length ? fmt(ap.reduce((s, x) => s + x, 0) / ap.length) : "No hay notas aprobadas"],
                    ["Promedio de desaprobadas",
                        de.length ? fmt(de.reduce((s, x) => s + x, 0) / de.length) : "No hay notas desaprobadas"]
                ];

                break;
            }

            // EJERCICIO 10
            case 10: {

                let x = n(0);

                if (!Number.isInteger(x))
                    throw Error("Ingresa un número entero.");

                let sum = String(Math.abs(x))
                    .split("")
                    .reduce((s, d) => s + Number(d), 0);

                r = [
                    ["Número ingresado", x],
                    ["Suma de sus dígitos", sum]
                ];

                break;
            }

            // EJERCICIO 11
            case 11: {

                let p = n(0);
                let c = n(1);

                if (p < 0 || c < 0)
                    throw Error("Precio y cantidad no pueden ser negativos.");

                let venta = p * c;
                let iva = venta * .15;
                let bruto = venta + iva;
                let d = bruto >= 50 ? bruto * .05 : 0;

                r = [
                    ["Precio de venta", fmt(venta)],
                    ["IVA (15%)", fmt(iva)],
                    ["Precio bruto", fmt(bruto)],
                    ["Descuento", fmt(d)],
                    ["Total a pagar", fmt(bruto - d)]
                ];

                break;
            }

            // EJERCICIO 12
            case 12: {

                let a = arr(v[0], "números", 50);

                r = [
                    ["Pares", a.filter(x => x % 2 === 0).length],
                    ["Impares", a.filter(x => x % 2 !== 0).length],
                    ["Positivos", a.filter(x => x > 0).length],
                    ["Negativos", a.filter(x => x < 0).length],
                    ["Ceros", a.filter(x => x === 0).length]
                ];

                break;
            }

            // EJERCICIO 13
            case 13: {

                let x = n(0);

                if (!Number.isInteger(x) || x < 0 || x > 170)
                    throw Error("Ingresa un entero entre 0 y 170.");

                let f = 1n;

                for (let i = 2; i <= x; i++) {
                    f *= BigInt(i);
                }

                r = [
                    ["Factorial de " + x, f.toString()]
                ];

                break;
            }

            // EJERCICIO 14
            case 14: {

                let a = arr(v[0], "valores", 100);

                let suma = a.reduce((s, x) => s + x, 0);

                r = [
                    ["Cantidad de valores", 100],
                    ["Suma", fmt(suma)],
                    ["Media", fmt(suma / 100)]
                ];

                break;
            }

            // EJERCICIO 15
            case 15: {

                let a = Array.from(
                    { length: 191 },
                    (_, i) => 20 + i * 2
                );

                let s = a.reduce((x, y) => x + y, 0);

                let p = a.reduce(
                    (x, y) => x * BigInt(y),
                    1n
                );

                r = [
                    ["Cantidad de números pares", a.length],
                    ["Suma", s],
                    ["Producto", p.toString()]
                ];

                break;
            }

            // EJERCICIO 18
            case 18: {

                let a = v[0]
                    .split(",")
                    .map(x => x.trim().toLowerCase());

                let found = a.find(x =>
                    /^[aeiouáéíóú]$/.test(x)
                );

                if (!found)
                    throw Error("No se encontró una vocal.");

                r = [
                    ["Primera vocal encontrada", found]
                ];

                break;
            }

            // EJERCICIO 19
            case 19: {

                let x = n(0);

                r = [
                    ["Número", fmt(x)],
                    ["Clasificación",
                        Number.isInteger(x)
                            ? "No tiene parte fraccionaria"
                            : "Tiene parte fraccionaria"]
                ];

                break;
            }

            // EJERCICIO 20
            case 20: {

                let a = n(0);
                let b = n(1);
                let c = n(2);

                if (a === 0)
                    throw Error("El coeficiente a debe ser diferente de cero.");

                let d = b * b - 4 * a * c;

                if (d > 0) {

                    r = [
                        ["Discriminante", fmt(d)],
                        ["Primera raíz", fmt((-b + Math.sqrt(d)) / (2 * a))],
                        ["Segunda raíz", fmt((-b - Math.sqrt(d)) / (2 * a))]
                    ];

                } else if (d === 0) {

                    r = [
                        ["Discriminante", "0"],
                        ["Raíz doble", fmt(-b / (2 * a))]
                    ];

                } else {

                    let re = -b / (2 * a);
                    let im = Math.sqrt(-d) / (2 * Math.abs(a));

                    r = [
                        ["Discriminante", fmt(d)],
                        ["Primera raíz", `${fmt(re)} + ${fmt(im)}i`],
                        ["Segunda raíz", `${fmt(re)} - ${fmt(im)}i`]
                    ];
                }

                break;
            }

            // EJERCICIO 21
            case 21: {

                let a = arr(v[0], "primeros números", 10);
                let b = arr(v[1], "segundos números", 10);

                r = [];

                for (let i = 0; i < 10; i++) {

                    r.push([
                        `Proceso ${i + 1}`,
                        `Suma ${fmt(a[i] + b[i])} ·
                         Resta ${fmt(a[i] - b[i])} ·
                         Producto ${fmt(a[i] * b[i])} ·
                         División ${b[i] === 0 ? "indefinida" : fmt(a[i] / b[i])}`
                    ]);
                }

                break;
            }

            // EJERCICIO 22
            case 22: {

                let a = arr(v[0], "números");

                if (a.at(-1) !== 0)
                    throw Error("La lista debe terminar en 0.");

                r = a.slice(0, -1).map((x, i) => [
                    `Proceso ${i + 1}`,
                    `Cubo: ${fmt(x ** 3)} ·
                     Raíz: ${x < 0 ? "No es real" : fmt(Math.sqrt(x))}`
                ]);

                if (!r.length)
                    r = [["Resultado", "Se finalizó sin cálculos."]];

                break;
            }

            // EJERCICIO 23
            case 23: {

                let a = arr(v[0], "primeros números");
                let b = arr(v[1], "segundos números");

                let end = a.indexOf(0);

                if (end < 0)
                    throw Error("La primera lista debe incluir 0 para finalizar.");

                r = [];

                for (let i = 0; i < end; i++) {

                    if (b[i] === undefined)
                        throw Error("Falta el segundo número del proceso " + (i + 1));

                    r.push([
                        `Proceso ${i + 1}`,
                        `Suma ${fmt(a[i] + b[i])} ·
                         Resta ${fmt(a[i] - b[i])} ·
                         Producto ${fmt(a[i] * b[i])} ·
                         División ${b[i] === 0 ? "indefinida" : fmt(a[i] / b[i])}`
                    ]);
                }

                break;
            }

            // EJERCICIO 24
            case 24: {

                let a = n(0);
                let b = n(1);
                let c = n(2);

                if (
                    a <= 0 || b <= 0 || c <= 0 ||
                    a + b <= c ||
                    a + c <= b ||
                    b + c <= a
                ) {
                    throw Error("Los lados deben ser positivos y cumplir la desigualdad triangular.");
                }

                let s = (a + b + c) / 2;

                r = [
                    ["Semiperímetro", fmt(s)],
                    ["Área (fórmula de Herón)",
                        fmt(Math.sqrt(s * (s - a) * (s - b) * (s - c)))]
                ];

                break;
            }

            // EJERCICIO 25
            case 25: {

                let a = n(0);
                let b = n(1);

                if (a < 0 || b < 0)
                    throw Error("Los catetos no pueden ser negativos.");

                r = [
                    ["Hipotenusa", fmt(Math.hypot(a, b))]
                ];

                break;
            }

            // EJERCICIO 26
            case 26: {

                let x = n(0);

                if (x < 0)
                    throw Error("El radio no puede ser negativo.");

                r = [
                    ["Longitud de circunferencia", fmt(2 * Math.PI * x)],
                    ["Área del círculo", fmt(Math.PI * x * x)],
                    ["Volumen de la esfera", fmt(4 / 3 * Math.PI * x ** 3)]
                ];

                break;
            }

            // EJERCICIO 27
            case 27: {

                let a = arr(v[0], "consumos", 130);

                if (a.some(x => x < 0))
                    throw Error("Los consumos no pueden ser negativos.");

                let d = a.map(x => x > 130 ? x * .15 : 0);

                let total = a.reduce(
                    (s, x, i) => s + x - d[i],
                    0
                );

                r = [
                    ["Consumos procesados", 130],
                    ["Descuentos aplicados",
                        fmt(d.reduce((s, x) => s + x, 0))],
                    ["Total a pagar", fmt(total)]
                ];

                break;
            }

            // EJERCICIO 28
            case 28: {

                let x = n(0);

                if (!Number.isInteger(x) || x < 8)
                    throw Error("El número final debe ser un entero igual o mayor que 8.");

                r = [
                    ["Suma desde 8 hasta " + x,
                        fmt((x * (x + 1) / 2) - 28)]
                ];

                break;
            }

            // EJERCICIO 29
            case 29: {

                let a = arr(v[0], "egresos");

                if (a.at(-1) !== -1)
                    throw Error("La lista debe terminar con -1 para finalizar.");

                let gastos = a.slice(0, -1);

                if (gastos.some(x => x < 0))
                    throw Error("Los egresos deben ser positivos.");

                let total = gastos.reduce((s, x) => s + x, 0);

                r = [
                    ["Caja inicial", "3.71"],
                    ["Cantidad de egresos", gastos.length],
                    ["Total de egresos", fmt(total)],
                    ["Saldo de caja", fmt(3.71 - total)]
                ];

                break;
            }

            // EJERCICIO 30
            case 30: {

                let a = n(0);
                let b = n(1);

                if (a < 0 || a > 20 || b < 0 || b > 20)
                    throw Error("Las notas deben estar entre 0 y 20.");

                let p = (a + b) / 2;

                r = [
                    ["Promedio", fmt(p)],
                    ["Estado", p >= 10.5 ? "APROBADO" : "DESAPROBADO"]
                ];

                break;
            }

            // EJERCICIO 31
            case 31: {

                let a = v[0]
                    .split(",")
                    .map(x => x.trim().toLowerCase());

                if (a.length !== 10)
                    throw Error("Debes ingresar exactamente 10 deportes.");

                let valid = [
                    "voley", "vóley",
                    "futbol", "fútbol",
                    "basquet", "básquet",
                    "ajedrez"
                ];

                if (a.some(x => !valid.includes(x)))
                    throw Error("Usa fútbol, básquet, vóley o ajedrez.");

                r = [
                    ["Vóley", a.filter(x => ["voley", "vóley"].includes(x)).length],
                    ["Fútbol", a.filter(x => ["futbol", "fútbol"].includes(x)).length],
                    ["Básquet", a.filter(x => ["basquet", "básquet"].includes(x)).length],
                    ["Ajedrez", a.filter(x => x === "ajedrez").length]
                ];

                break;
            }

            // EJERCICIO 32
            case 32: {

                let keys = [
                    "tienes",
                    "que ser",
                    "invitado",
                    "para",
                    "ingresar"
                ];

                let entered = v.map(x => x.toLowerCase());

                let ok = keys.every((x, i) => entered[i] === x);

                r = [
                    ["Resultado",
                        ok ? "BIENVENIDO A LA FIESTA" : "TE EQUIVOCASTE DE FIESTA"],
                    ["Acceso", ok ? "Permitido" : "Denegado"]
                ];

                break;
            }

            default:
                throw Error("Ejercicio no disponible.");
        }

        show(r);

    } catch (err) {

        $("result").className = "result error";

        $("result").textContent =
            "No se pudo ejecutar el ejercicio.\n" + err.message;
    }
}

// ==========================================
// FILTROS DEL MENÚ
// ==========================================

document.querySelectorAll(".nav button").forEach(b => {

    b.onclick = () => {

        filter = b.dataset.filter;

        $("category").value = filter;

        $("crumb").textContent =
            filter === "Todos" ? "Todos los ejercicios" : filter;

        document.querySelectorAll(".nav button").forEach(x => {
            x.classList.toggle("active", x === b);
        });

        render();
    };
});

// ==========================================
// FILTRO POR CATEGORÍA
// ==========================================

$("category").onchange = e => {

    filter = e.target.value;

    $("crumb").textContent =
        filter === "Todos" ? "Todos los ejercicios" : filter;

    document.querySelectorAll(".nav button").forEach(x => {
        x.classList.toggle(
            "active",
            x.dataset.filter === filter
        );
    });

    render();
};

// ==========================================
// BUSCADOR
// ==========================================

$("search").oninput = render;

// MOSTRAR TODOS LOS EJERCICIOS AL INICIAR

render();
