const formatoMoneda = (valor) => {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP"
    }).format(valor);
};

function calcular() {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const out = document.getElementById("resultado");
    out.innerText = "";

    if (isNaN(num1) || isNaN(num2)) {
        Swal.fire({
            title: "Error",
            icon: "error",
            text: "Por favor ingrese un número válido"
        });
    } else {
        const resultado = num1 * num2;
        Swal.fire({
            title: "Respuesta",
            icon: "success",
            html: `
                <p style="color:black;">
                    El resultado es<br>
                    <b style="color:#303233ff;">${resultado}</b>
                </p>
            `
        });
    }
}

const salarios = () => {

    const nombre = document.getElementById("nombre").value;
    const salario = parseFloat(document.getElementById("salario").value);
    const diaslab = parseFloat(document.getElementById("diaslab").value);
    let auxtransporte = document.getElementById("aux").value;
    let horasEx = parseFloat(document.getElementById("horasE").value);
    let comisiones = parseFloat(document.getElementById("comision").value);
    let arl = document.getElementById("arl").value;

    if (!nombre || isNaN(salario) || isNaN(diaslab)) {
        Swal.fire({
            icon: "error",
            title: "Datos incompletos",
            text: "Por favor ingrese nombre, salario y días trabajados."
        });
        return;
    }

    if (isNaN(horasEx)) horasEx = 0;
    if (isNaN(comisiones)) comisiones = 0;

    auxtransporte = auxtransporte === "1" ? 97032 : 0;
    const salarioReal = (salario / 30) * diaslab;
    const valorHoraNormal = (salario / 30) / 8;
    const valorHoraExtra = valorHoraNormal * 1.35;
    const totalHorasExtra = valorHoraExtra * horasEx;
    const totalDevengado = salarioReal + auxtransporte + comisiones + totalHorasExtra;
    const baseAportes = salarioReal + comisiones + totalHorasExtra;
    const salud = baseAportes * 0.04;
    const pension = baseAportes * 0.04;
    const deducciones = salud + pension;
    const netoPagar = totalDevengado - deducciones;
    const ApSalud = baseAportes * 0.085;
    const ApPension = baseAportes * 0.12;
    const totalSeguridadSocial = ApSalud + ApPension;
    const cesantias = totalDevengado * 0.0833;
    const intereses = cesantias * 0.12;
    const prima = totalDevengado * 0.0833;
    const vacaciones = salario * 0.0417;
    const caja = baseAportes * 0.04;
    const icbf = baseAportes * 0.03;
    const sena = baseAportes * 0.02;
    const parafiscales = caja + icbf + sena;
    const nivelArl = {
        "1": 0.00522,
        "2": 0.01044,
        "3": 0.02436,
        "4": 0.04350,
        "5": 0.06960
    };

    const arlTotal = baseAportes * nivelArl[arl];
    const totalApropiado = cesantias + intereses + prima + vacaciones + parafiscales + arlTotal;
    const granTotal = totalDevengado + totalSeguridadSocial + totalApropiado;

    Swal.fire({
        icon: "success",
        title: `Señor(a)<br>${nombre}`,
        width: "40em",
        heightAuto: false,
        customClass: { popup: 'popup-scroll' },
        html: `
        <div style="text-align:left; font-size:15px;">

            <p style="color:${salarioReal > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${salarioReal > 0 ? '+ ' : ''}Salario Real:</strong> 
                ${formatoMoneda(salarioReal)}
            </p>
            <p style="color:${auxtransporte > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${auxtransporte > 0 ? '+ ' : ''}Auxilio de Transporte:</strong> 
                ${formatoMoneda(auxtransporte)}
            </p>
            <p style="color:${comisiones > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${comisiones > 0 ? '+ ' : ''}Comisiones:</strong> 
                ${formatoMoneda(comisiones)}
            </p>
            <p style="color:${totalHorasExtra > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${totalHorasExtra > 0 ? '+ ' : ''}Horas Extra:</strong> 
                ${formatoMoneda(totalHorasExtra)}
            </p>
            <p style="color:#303233ff;"><strong>Total Devengado:</strong> ${formatoMoneda(totalDevengado)}</p>
            <hr>
            <p style="color:#a11b58;"><strong>− Salud (4%):</strong> ${formatoMoneda(salud)}</p>
            <p style="color:#a11b58;"><strong>− Pensión (4%):</strong> ${formatoMoneda(pension)}</p>
            <p style="color:#a11b58;"><strong>− Total Deducciones:</strong> ${formatoMoneda(deducciones)}</p>
            <p style="color:#303233ff;"><strong>Neto a Pagar:</strong> ${formatoMoneda(netoPagar)}</p>
            <hr>
            <p style="color:${ApSalud > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${ApSalud > 0 ? '+ ' : ''}Aporte Salud Empresa:</strong> 
                ${formatoMoneda(ApSalud)}
            </p>
            <p style="color:${ApPension > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${ApPension > 0 ? '+ ' : ''}Aporte Pensión Empresa:</strong> 
                ${formatoMoneda(ApPension)}
            </p>
            <p style="color:#303233ff;"><strong>Total Seguridad Social:</strong> ${formatoMoneda(totalSeguridadSocial)}</p>
            <hr>
            <p style="color:${cesantias > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${cesantias > 0 ? '+ ' : ''}Cesantías:</strong> 
                ${formatoMoneda(cesantias)}
            </p>
            <p style="color:${intereses > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${intereses > 0 ? '+ ' : ''}Intereses Cesantías:</strong> 
                ${formatoMoneda(intereses)}
            </p>
            <p style="color:${prima > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${prima > 0 ? '+ ' : ''}Prima:</strong> 
                ${formatoMoneda(prima)}
            </p>
            <p style="color:${vacaciones > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${vacaciones > 0 ? '+ ' : ''}Vacaciones:</strong> 
                ${formatoMoneda(vacaciones)}
            </p>
            <p style="color:${caja > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${caja > 0 ? '+ ' : ''}Caja de Compensación:</strong> 
                ${formatoMoneda(caja)}
            </p>
            <p style="color:${icbf > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${icbf > 0 ? '+ ' : ''}ICBF:</strong> 
                ${formatoMoneda(icbf)}
            </p>
            <p style="color:${sena > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${sena > 0 ? '+ ' : ''}SENA:</strong> 
                ${formatoMoneda(sena)}
            </p>
            <p style="color:${arlTotal > 0 ? '#0b5848' : '#b15911ff'};">
                <strong>${arlTotal > 0 ? '+ ' : ''}ARL:</strong> 
                ${formatoMoneda(arlTotal)}
            </p>

            <p style="color:#303233ff;"><strong>Total Apropiado:</strong> ${formatoMoneda(totalApropiado)}</p>
            <hr>

            <p style="
                color:black;
                font-size:30px;
                font-weight:bold;
                margin-top:20px;
                text-align:center;
                padding:10px 0;">
                 GRAN TOTAL <br>
                ${formatoMoneda(granTotal)}
            </p>

        </div>
        `
    });
};