class Turbina
{
    private  numTurbinas:number = 0;
    public constructor( n :number) 
    {
        this.numTurbinas = n;
    }
    public  ToString()
    {
        return this.numTurbinas + " Turbina/s";
    }
}

class Helice
{
    private  numHelices:number = 0;
    public constructor( n:number)
    {
        this.numHelices = n;
    }
    public ToString()
    {
        return this.numHelices + " hélice/s";
}

}

class TrendeAterrizaje
{
    private  numNeumaticos:number = 0;
    private  numAmortiguadores:number= 0;
    private  fijoRetractil:boolean = false;
    public constructor(a:number, b:number, c:boolean)
    {
        this.numNeumaticos = a;
        this.numAmortiguadores = b;
        this.fijoRetractil = c;
    }
    public  ToString()
    {
        let mensaje:string = "Tren de Aterrizaje compuesto por: ";
        if (this.fijoRetractil)
        {
            mensaje += " con Retractil fijo, ";
        }
        mensaje +=  this.numNeumaticos + " neumáticos, " + this.numAmortiguadores + " amoriguadores ";
        return mensaje;
    }
}

class Cubierta
{
    private cabinaTripulacion:boolean = false;
    private cabinaVuelo:boolean = false;
    private sistemaEmergencia:boolean = false;
    private numTanquesCombustible:number = 0;
    private numPuertasSalidas:number = 0;
    public constructor( pCabinaTripulacion:boolean,  pCabinaVuelo:boolean,  pSistemaEmergencia:boolean,  pTanquesCombustible:number,  pPuertasSalida:number)
    {
        this.cabinaTripulacion = pCabinaTripulacion;
        this.cabinaVuelo = pCabinaVuelo;
        this.sistemaEmergencia = pSistemaEmergencia;
        this.numTanquesCombustible = pTanquesCombustible;
        this.numPuertasSalidas = pPuertasSalida;
    }

    public ToString()
    {
        let mensaje = "Cubierta compuesta de: ";
        if (this.cabinaVuelo)
        {
            mensaje += " Cubierta de Vuelo, ";
        }
        if (this.cabinaTripulacion)
        {
            mensaje += " Cubierta de Tripulación, ";
        }
        if (this.sistemaEmergencia)
        {
            mensaje += " Sistema de Emergencia, ";
        }
        mensaje += this.numTanquesCombustible + " Tanques de Combustible, ";
        mensaje += this.numPuertasSalidas + " Puertas de Salida.";
        return mensaje;
    }
}

class Alas
{
   private  numAlasFrente:number = 0;
   private  numAlasCola:number = 0;
   public constructor( mAlasFrente:number,  nAlasCola:number) 
   {
    this.numAlasFrente = mAlasFrente;
    this.numAlasCola = nAlasCola;
   }

    public ToString()
    {
        return "Alas Frontales: " + this.numAlasFrente + " Alas Posteriore: " + this.numAlasCola;
    }

}

class Aeroplano
{
    private  helice: Helice ;
    private  trenAterrizaje:TrendeAterrizaje;
    private  alas: Alas ;
    private  cubierta:Cubierta ;

    constructor( phelice:Helice,  pTrenAterrizaje:TrendeAterrizaje,  pAlas:Alas,  pCubierta:Cubierta)
    {
         this.helice = phelice;
         this.trenAterrizaje = pTrenAterrizaje;
         this.alas = pAlas;
         this.cubierta = pCubierta;
    }
    public  ToString()
    {
        let mensaje = "Aeroplano compuesto por: ";
        mensaje += this.helice.ToString();
        mensaje += this.alas.ToString();
        mensaje += this.trenAterrizaje.ToString();
        mensaje += this.cubierta.ToString();
        return mensaje;

    }
}
// Asociacion simple entre Aeroplano y Piloto, un aeroplano puede tener un piloto, pero no es necesario para su existencia
class Piloto {
    private nombre:string;

    constructor(nombre:string){
        this.nombre = nombre;
    }

    public ToString(){
        return "Piloto: " + this.nombre;
    }
}

//Agregacion entre Aeropuerto y Piloto, un aeropuerto puede tener un piloto, pero el piloto puede existir sin el aeropuerto
class Aeropuerto {
    private nombre:string;
    private piloto:Piloto;

    constructor(nombre:string, piloto:Piloto){
        this.nombre = nombre;
        this.piloto = piloto;
    }

    public ToString(){
        return "Aeropuerto: " + this.nombre + " - " + this.piloto.ToString();
    }
}

let  helice: Helice = new Helice(3);
let  trenAterrizaje:TrendeAterrizaje = new TrendeAterrizaje(2,3,true);
let  alas: Alas = new Alas(2,3);
let  cubierta:Cubierta = new Cubierta(true,true,true,4,4);

let aeroplano=new Aeroplano(helice, trenAterrizaje, alas, cubierta);
console.log(aeroplano.ToString());

let piloto = new Piloto("Carlos");

let aeropuerto = new Aeropuerto("Aeropuerto Internacional", piloto);

console.log(piloto.ToString());
console.log(aeropuerto.ToString());