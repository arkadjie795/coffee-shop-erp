import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';
import 'package:path_provider/path_provider.dart';

class DbHelper {
 static final DbHelper instance = DbHelper._init();
 static Database? _database;

 DbHelper._init();

 Future<Database> get database async {
  if (_database != null) return _database!;
  _database = await _initDB('pos_offline.db');
  return _database!;
 }

 Future<Database> _initDB(String filePath) async {
  final dbPath = await getApplicationDocumentsDirectory();
  final path = join(dbPath.path, filePath);
  return await openDatabase(path, version: 1, onCreate: _createDB);
 }

 Future _createDB(Database db, int version) async {
  await db.execute('''
   CREATE TABLE local_orders (
    id TEXT PRIMARY KEY,
    total_amount REAL NOT NULL,
    payment_method TEXT NOT NULL,
    is_synced INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
   )
  ''');
 }

 Future<void> insertOrder(Map<String, dynamic> order) async {
  final db = await instance.database;
  await db.insert('local_orders', order, conflictAlgorithm: ConflictAlgorithm.replace);
 }

 Future<List<Map<String, dynamic>>> getUnsyncedOrders() async {
  final db = await instance.database;
  return await db.query('local_orders', where: 'is_synced = ?', whereArgs: [0]);
 }

 Future<void> markAsSynced(String id) async {
  final db = await instance.database;
  await db.update('local_orders', {'is_synced': 1}, where: 'id = ?', whereArgs: [id]);
 }
}