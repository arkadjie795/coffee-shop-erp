import 'package:flutter/material.dart';
import 'package:geolocator/geolocator.dart';

class AttendanceScreen extends StatefulWidget {
 const AttendanceScreen({super.key});

 @override
 State<AttendanceScreen> createState() => _AttendanceScreenState();
}

class _AttendanceScreenState extends State<AttendanceScreen> {
 String _status = 'Belum Absen';

 Future<void> _processAttendance() async {
  bool serviceEnabled = await Geolocator.isLocationServiceEnabled();
  if (!serviceEnabled) {
   setState(() => _status = 'GPS mati. Nyalakan GPS.');
   return;
  }

  LocationPermission permission = await Geolocator.checkPermission();
  if (permission == LocationPermission.denied) {
   permission = await Geolocator.requestPermission();
   if (permission == LocationPermission.denied) {
    setState(() => _status = 'Izin GPS ditolak.');
    return;
   }
  }

  Position position = await Geolocator.getCurrentPosition(desiredAccuracy: LocationAccuracy.high);

  if (position.isMocked) {
   setState(() => _status = 'FAKE GPS TERDETEKSI!\nAbsen Otomatis Ditolak.');
   return;
  }

  setState(() => _status = 'Absen Berhasil!\nLat: ${position.latitude}\nLng: ${position.longitude}');
 }

 @override
 Widget build(BuildContext context) {
  return Scaffold(
   appBar: AppBar(title: const Text('Absensi Karyawan')),
   body: Center(
    child: Column(
     mainAxisAlignment: MainAxisAlignment.center,
     children: [
      Text(_status, textAlign: TextAlign.center),
      const SizedBox(height: 20),
      ElevatedButton(
       onPressed: _processAttendance,
       child: const Text('Absen Sekarang'),
      ),
     ],
    ),
   ),
  );
 }
}