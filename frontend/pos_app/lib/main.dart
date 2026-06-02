import 'package:flutter/material.dart';
import 'package:uuid/uuid.dart';
import 'core/local_db/db_helper.dart';
import 'core/sync_engine/sync_service.dart';

void main() async {
 WidgetsFlutterBinding.ensureInitialized();

 // 1. Inisialisasi Database Lokal (SQLite)
 await DbHelper.instance.database;

 // 2. Nyalakan Mesin Sinkronisasi Latar Belakang
 SyncService.instance.startSyncTimer();

 runApp(const PosApp());
}

class PosApp extends StatelessWidget {
 const PosApp({super.key});

 @override
 Widget build(BuildContext context) {
  return MaterialApp(
   title: 'Coffee ERP - POS',
   theme: ThemeData(primarySwatch: Colors.brown),
   home: const PosHomePage(),
  );
 }
}

class PosHomePage extends StatefulWidget {
 const PosHomePage({super.key});

 @override
 State<PosHomePage> createState() => _PosHomePageState();
}

class _PosHomePageState extends State<PosHomePage> {
 void _processOfflineOrder() async {
  final uuid = const Uuid().v4();
  final order = {
   'id': uuid,
   'total_amount': 25000.0,
   'payment_method': 'CASH',
   'is_synced': 0, // 0 = Belum disinkronkan ke NestJS
   'created_at': DateTime.now().toIso8601String(),
  };

  // Simpan Mutlak ke SQLite secara instant (Optimistic UI)
  await DbHelper.instance.insertOrder(order);

  if (mounted) {
   ScaffoldMessenger.of(context).showSnackBar(
    SnackBar(content: Text('Pesanan Luring Tersimpan! (ID: $uuid)')),
   );
  }
 }

 @override
 Widget build(BuildContext context) {
  return Scaffold(
   appBar: AppBar(title: const Text('POS Kasir (Offline First)')),
   body: Center(
    child: ElevatedButton(
     style: ElevatedButton.styleFrom(
      padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 20),
     ),
     onPressed: _processOfflineOrder,
     child: const Text('Bayar 1x Kopi Susu (Rp 25.000)'),
    ),
   ),
  );
 }
}