/**
 * Kendaraan
 */ 
class Kendaraan {
String platNomor;
double jarakTempuh;


Kendaraan(String platNomor, double jarakTempuh) {
this.platNomor = platNomor;
this.jarakTempuh = jarakTempuh;
}

public double hitungBiayaBBM() {
    return 0;
}
    
}

/**
 * Innerindex
 */
class Mobil extends Kendaraan {
double efisiensi;

Mobil(String platNomor, double jarakTempuh, double efisiensi) {
    super(platNomor, jarakTempuh);
    this.efisiensi = efisiensi;
}

@Override
public double hitungBiayaBBM() {
    return ((jarakTempuh / efisiensi) * 13000);
}
}


class Truk extends Kendaraan{
double efisiensi;

Truk(String platNomor, double jarakTempuh, double efisiensi) {
    super(platNomor, jarakTempuh);
    this.efisiensi = efisiensi;
}

@Override 
public double hitungBiayaBBM () {
    return (((jarakTempuh / efisiensi) * 1.1) * 15000);
}
    
}





public class index {
public static void main(String[] args) {
    
    Kendaraan[] daftarKendaraan = new Kendaraan[2];
    daftarKendaraan[0] = new Mobil("1234", 100,100);
    daftarKendaraan[1] = new Truk("4567", 100, 100);


    for (Kendaraan i  : daftarKendaraan) {
        System.out.println("BIAYA BBM : " + i.platNomor + " Adalah : " + i.hitungBiayaBBM());
    }
}
    
}