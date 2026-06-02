import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:pos_app/main.dart' as app;

void main() {
 IntegrationTestWidgetsFlutterBinding.ensureInitialized();

 testWidgets('Test Alur Pesanan POS Offline First', (WidgetTester tester) async {
  // Jalankan aplikasi POS
  app.main();
  await tester.pumpAndSettle();

  // Verifikasi tombol bayar muncul di layar
  expect(find.text('Bayar 1x Kopi Susu (Rp 25.000)'), findsOneWidget);

  // Simulasikan kasir menekan tombol bayar
  await tester.tap(find.text('Bayar 1x Kopi Susu (Rp 25.000)'));
  await tester.pumpAndSettle();

  // Verifikasi notifikasi SnackBar muncul tanda sukses tersimpan di SQLite
  expect(find.textContaining('Pesanan Luring Tersimpan!'), findsOneWidget);
 });
}