import 'package:flutter/material.dart';
import 'features/attendance/attendance_screen.dart';

void main() {
 runApp(const EmployeeApp());
}

class EmployeeApp extends StatelessWidget {
 const EmployeeApp({super.key});

 @override
 Widget build(BuildContext context) {
  return MaterialApp(
   title: 'Employee App',
   theme: ThemeData(primarySwatch: Colors.teal),
   home: const AttendanceScreen(),
  );
 }
}