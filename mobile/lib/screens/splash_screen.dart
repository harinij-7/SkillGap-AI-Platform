import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
import 'role_selection_screen.dart';
import 'candidate/candidate_dashboard_screen.dart';
import 'company/company_dashboard_screen.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({Key? key}) : super(key: key);

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  @override
  void initState() {
    super.initState();
    _checkAuth();
  }

  void _checkAuth() async {
    await Future.delayed(const Duration(seconds: 2));
    if (!mounted) return;

    final auth = Provider.of<AuthProvider>(context, listen: false);
    if (auth.isAuthenticated) {
      if (auth.role == 'CANDIDATE') {
        Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => const CandidateDashboardScreen()));
      } else {
        Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => const CompanyDashboardScreen()));
      }
    } else {
      Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => const RoleSelectionScreen()));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0F172A),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: const [
            Icon(Icons.auto_awesome, size: 64, color: Color(0xFF06B6D4)),
            SizedBox(height: 16),
            Text(
              "SkillGap AI",
              style: TextStyle(color: Colors.white, fontSize: 32, fontWeight: FontWeight.extrabold),
            ),
            SizedBox(height: 8),
            Text(
              "Don't just find a job. Understand why you match it.",
              textAlign: TextAlign.center,
              style: TextStyle(color: Colors.slate400, fontSize: 12),
            ),
            SizedBox(height: 32),
            CircularProgressIndicator(color: Color(0xFF6366F1)),
          ],
        ),
      ),
    );
  }
}
