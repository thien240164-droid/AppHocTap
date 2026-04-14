import { Award, BarChart2, Bell, Calendar, CheckCircle, FileText, GraduationCap, Home, Shield, User } from 'lucide-react-native';
import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Kết quả Học tập &</Text>
          <Text style={styles.headerTitle}>Rèn Luyện</Text>
        </View>
        <TouchableOpacity style={styles.bellButton}>
          <Bell color="#1E3A8A" size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Main GPA Card */}
        <View style={styles.mainCard}>
          <Text style={styles.mainCardSubtitle}>TBC TÍCH LŨY (HỆ 4)</Text>
          <View style={styles.gpaRow}>
            <Text style={styles.mainCardGpa}>3.84</Text>
            <Text style={styles.mainCardMax}> / 4.0</Text>
          </View>
          <View style={styles.mainCardFooter}>
            <View style={styles.rankBadge}>
              <Text style={styles.rankText}>XẾP HẠNG: 12/450</Text>
            </View>
            <Text style={styles.excellentText}>XUẤT SẮC</Text>
          </View>
          {/* Background Star Icon */}
          <View style={styles.bgStar}>
            <Award color="rgba(255,255,255,0.1)" size={120} />
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.gridContainer}>
          {/* Card 1 */}
          <View style={styles.statCard}>
            <View style={styles.cardHeader}>
              <BarChart2 color="#64748B" size={16} />
              <Text style={styles.cardTitle}>TBC HỆ 4</Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardValue}>3.78</Text>
              <Text style={styles.cardUnit}>GPA</Text>
            </View>
            <View style={styles.badgeGood}>
              <Text style={styles.badgeGoodText}>Loại: Giỏi</Text>
            </View>
          </View>

          {/* Card 2 */}
          <View style={styles.statCard}>
            <View style={styles.cardHeader}>
              <BarChart2 color="#64748B" size={16} />
              <Text style={styles.cardTitle}>TBC HỆ 10</Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardValue}>8.92</Text>
              <Text style={styles.cardUnit}>Điểm</Text>
            </View>
            <View style={styles.badgeExcellent}>
              <Text style={styles.badgeExcellentText}>Xuất sắc</Text>
            </View>
          </View>

          {/* Card 3 */}
          <View style={styles.statCard}>
            <View style={styles.cardHeader}>
              <FileText color="#64748B" size={16} />
              <Text style={styles.cardTitle}>TÍN CHỈ</Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardValue}>86</Text>
              <Text style={styles.cardUnit}>/ 132 TC</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: '65%' }]} />
            </View>
          </View>

          {/* Card 4 */}
          <View style={styles.statCard}>
            <View style={styles.cardHeader}>
              <Shield color="#64748B" size={16} />
              <Text style={styles.cardTitle}>RÈN LUYỆN</Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardValue}>92</Text>
              <Text style={styles.cardUnit}>/ 100</Text>
            </View>
            <View style={styles.badgeExcellent}>
              <Text style={styles.badgeExcellentText}>Xuất sắc</Text>
            </View>
          </View>
        </View>

        {/* Detailed Status Section */}
        <View style={styles.detailCard}>
          <View style={styles.detailHeaderRow}>
            <FileText color="#1E3A8A" size={20} />
            <Text style={styles.detailSectionTitle}>TÌNH TRẠNG HỌC TẬP CHI TIẾT</Text>
          </View>
          
          <View style={styles.detailStatsRow}>
            <View style={styles.detailStat}>
              <Text style={styles.detailStatLabel}>Số môn học lại</Text>
              <View style={styles.detailStatValueRow}>
                <Text style={styles.detailStatValueRed}>00</Text>
                <Text style={styles.detailStatUnit}>MÔN</Text>
              </View>
            </View>
            <View style={styles.detailStat}>
              <Text style={styles.detailStatLabel}>Số môn chờ điểm</Text>
              <View style={styles.detailStatValueRow}>
                <Text style={styles.detailStatValueBlue}>03</Text>
                <Text style={styles.detailStatUnit}>MÔN</Text>
              </View>
            </View>
          </View>

          <View style={styles.detailFooter}>
            <Text style={styles.updateTime}>Cập nhật lần cuối: Hôm nay,{'\n'}08:30 AM</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusBadgeText}>BÌNH{'\n'}THƯỜNG</Text>
            </View>
          </View>
        </View>

        {/* Progress Section */}
        <Text style={styles.sectionHeading}>TÓM TẮT TIẾN ĐỘ</Text>
        <View style={styles.progressCard}>
          <View style={styles.progressLeft}>
            <View style={styles.progressIconBg}>
              <CheckCircle color="#3B82F6" size={24} />
            </View>
            <View>
              <Text style={styles.progressTitle}>Hoàn thành chương trình</Text>
              <Text style={styles.progressSubtitle}>65% tổng số tín chỉ bắt buộc</Text>
            </View>
          </View>
          <View style={styles.progressCircle}>
            <Text style={styles.progressPercent}>65%</Text>
          </View>
        </View>

      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Home color="#94A3B8" size={24} />
          <Text style={styles.navText}>HOME</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Calendar color="#94A3B8" size={24} />
          <Text style={styles.navText}>CALENDAR</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItemActive}>
          <View style={styles.navIconActiveBg}>
            <GraduationCap color="#FFF" size={24} />
          </View>
          <Text style={styles.navTextActive}>ACADEMICS</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <User color="#94A3B8" size={24} />
          <Text style={styles.navText}>PROFILE</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1E3A8A' },
  bellButton: { padding: 8, backgroundColor: '#FFF', borderRadius: 50, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  
  // Main Card
  mainCard: { backgroundColor: '#1E3A8A', borderRadius: 24, padding: 24, marginBottom: 20, overflow: 'hidden', position: 'relative' },
  mainCardSubtitle: { color: '#93C5FD', fontSize: 14, fontWeight: '600', marginBottom: 8 },
  gpaRow: { flexDirection: 'row', alignItems: 'baseline', marginBottom: 16 },
  mainCardGpa: { color: '#FFF', fontSize: 48, fontWeight: 'bold' },
  mainCardMax: { color: '#93C5FD', fontSize: 20, fontWeight: '600' },
  mainCardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rankBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  rankText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  excellentText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  bgStar: { position: 'absolute', right: -20, top: -20 },

  // Grid
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  statCard: { width: '48%', backgroundColor: '#FFF', borderRadius: 20, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  cardTitle: { color: '#64748B', fontSize: 12, fontWeight: 'bold', marginLeft: 6 },
  cardBody: { flexDirection: 'row', alignItems: 'baseline', marginBottom: 12 },
  cardValue: { fontSize: 28, fontWeight: 'bold', color: '#1E3A8A' },
  cardUnit: { fontSize: 12, color: '#64748B', marginLeft: 4, fontWeight: '600' },
  badgeGood: { backgroundColor: '#EFF6FF', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  badgeGoodText: { color: '#3B82F6', fontSize: 12, fontWeight: 'bold' },
  badgeExcellent: { backgroundColor: '#DCFCE7', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  badgeExcellentText: { color: '#166534', fontSize: 12, fontWeight: 'bold' },
  progressBarBg: { height: 6, backgroundColor: '#E2E8F0', borderRadius: 3, width: '100%' },
  progressBarFill: { height: 6, backgroundColor: '#3B82F6', borderRadius: 3 },

  // Detail Card
  detailCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  detailHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  detailSectionTitle: { color: '#1E3A8A', fontSize: 14, fontWeight: 'bold', marginLeft: 8 },
  detailStatsRow: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#F1F5F9', paddingBottom: 20, marginBottom: 16 },
  detailStat: { alignItems: 'center' },
  detailStatLabel: { color: '#64748B', fontSize: 13, marginBottom: 8 },
  detailStatValueRow: { flexDirection: 'row', alignItems: 'baseline' },
  detailStatValueRed: { color: '#EF4444', fontSize: 24, fontWeight: 'bold' },
  detailStatValueBlue: { color: '#1E3A8A', fontSize: 24, fontWeight: 'bold' },
  detailStatUnit: { color: '#94A3B8', fontSize: 12, marginLeft: 4, fontWeight: 'bold' },
  detailFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  updateTime: { color: '#94A3B8', fontSize: 12, fontStyle: 'italic' },
  statusBadge: { backgroundColor: '#F1F5F9', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  statusBadgeText: { color: '#475569', fontSize: 12, fontWeight: 'bold', textAlign: 'center' },

  // Progress Section
  sectionHeading: { color: '#64748B', fontSize: 16, fontWeight: 'bold', marginBottom: 12, marginLeft: 4 },
  progressCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  progressLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  progressIconBg: { backgroundColor: '#EFF6FF', padding: 10, borderRadius: 16, marginRight: 12 },
  progressTitle: { color: '#1E3A8A', fontSize: 15, fontWeight: 'bold', marginBottom: 2 },
  progressSubtitle: { color: '#64748B', fontSize: 12 },
  progressCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#3B82F6', justifyContent: 'center', alignItems: 'center' },
  progressPercent: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },

  // Bottom Nav
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: '#FFF', paddingVertical: 12, paddingBottom: 24, position: 'absolute', bottom: 0, left: 0, right: 0, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  navItem: { alignItems: 'center' },
  navText: { color: '#94A3B8', fontSize: 10, fontWeight: 'bold', marginTop: 4 },
  navItemActive: { alignItems: 'center', top: -15 },
  navIconActiveBg: { backgroundColor: '#1E3A8A', padding: 16, borderRadius: 30, shadowColor: '#1E3A8A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  navTextActive: { color: '#1E3A8A', fontSize: 10, fontWeight: 'bold', marginTop: 8 },
});