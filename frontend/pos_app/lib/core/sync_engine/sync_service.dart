import 'dart:async';
import 'package:dio/dio.dart';
import '../local_db/db_helper.dart';

class SyncService {
 static final SyncService instance = SyncService._internal();
 SyncService._internal();
 Timer? _timer;
 final Dio _dio = Dio();

 // Catatan: Gunakan IP lokal mesin Anda (misal 192.168.x.x) jika diuji dari Emulator/Device Fisik.
 // Gunakan localhost/10.0.2.2 jika menggunakan web/emulator bawaan Android.
 final String _apiUrl = 'http://127.0.0.1:3000/api/pos/sync/orders';

 void startSyncTimer() {
  _timer = Timer.periodic(const Duration(seconds: 10), (timer) {
   _syncOfflineOrders();
  });
 }

 void stopSyncTimer() {
  _timer?.cancel();
 }

 Future<void> _syncOfflineOrders() async {
  try {
   final unsyncedOrders = await DbHelper.instance.getUnsyncedOrders();
   
   if (unsyncedOrders.isEmpty) {
    return; // Tidak ada data baru, hentikan eksekusi
   }

   print('Mencoba sinkronisasi ${unsyncedOrders.length} pesanan ke Cloud...');

   final response = await _dio.post(
    _apiUrl,
    data: {'orders': unsyncedOrders},
    options: Options(
     headers: {
      'Content-Type': 'application/json',
      // TODO: Tambahkan 'Authorization': 'Bearer <JWT_TOKEN>' saat integrasi login kasir selesai
     },
    ),
   );

   if (response.statusCode == 200 || response.statusCode == 201) {
    // Server akan mengembalikan daftar UUID yang berhasil disimpan
    final syncedIds = List<String>.from(response.data['synced_ids'] ?? []);
    
    for (var id in syncedIds) {
     await DbHelper.instance.markAsSynced(id);
    }
    print('Berhasil sinkronisasi ${syncedIds.length} pesanan!');
   }
  } catch (e) {
   // Akan error wajar saat tidak ada internet, biarkan saja (silent fail).
   // Sistem akan mencoba lagi 10 detik kemudian.
   print('Gagal sinkronisasi (Offline): $e');
  }
 }
}