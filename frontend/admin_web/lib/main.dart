import 'package:flutter/material.dart';

void main() {
 runApp(const AdminWebApp());
}

class AdminWebApp extends StatelessWidget {
 const AdminWebApp({super.key});

 @override
 Widget build(BuildContext context) {
  return MaterialApp(
   title: 'ERP Admin Dashboard',
   theme: ThemeData(primarySwatch: Colors.indigo),
   home: const DashboardScreen(),
  );
 }
}

class DashboardScreen extends StatelessWidget {
 const DashboardScreen({super.key});

 @override
 Widget build(BuildContext context) {
  return Scaffold(
   appBar: AppBar(title: const Text('Owner Dashboard - Multi Branch')),
   body: Center(
    child: Column(
     mainAxisAlignment: MainAxisAlignment.center,
     children: [
      Text('Selamat Datang di Dashboard Admin', style: TextStyle(fontSize: 20)),
      SizedBox(height: 10),
      Text('Pantau data penjualan dan inventaris secara real-time.'),
     ],
    ),
   ),
  );
 }
}