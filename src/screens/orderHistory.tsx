import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

type Order = {
  id: string;
  date: string;
  status: string;
  amount: string;
};

const dummyOrders: Order[] = [
  { id: 'ORD001', date: '2025-08-20', status: 'Delivered', amount: '$25.99' },
  { id: 'ORD002', date: '2025-08-18', status: 'Processing', amount: '$40.00' },
  { id: 'ORD003', date: '2025-08-15', status: 'Cancelled', amount: '$15.50' },
  { id: 'ORD004', date: '2025-08-10', status: 'Delivered', amount: '$29.99' },
];

export default function OrderHistoryTable() {
  const renderItem = ({ item }: { item: Order }) => (
    <View style={styles.row}>
      <Text style={[styles.cell, styles.id]}>{item.id}</Text>
      <Text style={[styles.cell, styles.date]}>{item.date}</Text>
      <Text style={[styles.cell, styles.status]}>{item.status}</Text>
      <Text style={[styles.cell, styles.amount]}>{item.amount}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.row, styles.header]}>
        <Text style={[styles.cell, styles.id]}>Order ID</Text>
        <Text style={[styles.cell, styles.date]}>Date</Text>
        <Text style={[styles.cell, styles.status]}>Status</Text>
        <Text style={[styles.cell, styles.amount]}>Amount</Text>
      </View>

      {/* List */}
      <FlatList
        data={dummyOrders}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#f2f2f2',
  },
  cell: {
    fontSize: 14,
  },
  id: {
    flex: 2,
    fontWeight: 'bold',
  },
  date: {
    flex: 3,
  },
  status: {
    flex: 3,
    textTransform: 'capitalize',
  },
  amount: {
    flex: 2,
    textAlign: 'right',
  },
  list: {
    maxHeight: 250,
  },
});
