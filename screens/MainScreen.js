import { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, StyleSheet } from 'react-native';

export default function MainScreen({ navigation }) {
    const [hours, setHours] = useState('');
    const [rate, setRate] = useState('');
    const [taxRate, setTaxRate] = useState('');
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const calculate = () => {
        const h = parseFloat(hours);
        const r = parseFloat(rate);
        const t = parseFloat(taxRate);

        if (isNaN(h) || isNaN(r) || isNaN(t) || h < 0 || r < 0 || t < 0) {
            setError('Please enter valid, non-negative numbers in all fields.');
            setResult(null);
            return;
        }
        setError('');

        let pay, overtime;
        if (h <= 40) {
            pay = h * r;
            overtime = 0;
        } else {
            pay = 40 * r;
            overtime = (h - 40) * r * 1.5;
        }
        const total = pay + overtime;
        const tax = pay * (t / 100);

        setResult({ pay, overtime, total, tax });
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.label}>Hours worked</Text>
            <TextInput style={styles.input} value={hours} onChangeText={setHours}
                       keyboardType="decimal-pad" placeholder="e.g. 45" />

            <Text style={styles.label}>Hourly rate ($)</Text>
            <TextInput style={styles.input} value={rate} onChangeText={setRate}
                       keyboardType="decimal-pad" placeholder="e.g. 20" />

            <Text style={styles.label}>Tax rate (%)</Text>
            <TextInput style={styles.input} value={taxRate} onChangeText={setTaxRate}
                       keyboardType="decimal-pad" placeholder="e.g. 15" />

            <Button title="Calculate" onPress={calculate} />
            {error !== '' && <Text style={styles.error}>{error}</Text>}

            {result && (
                <View style={styles.results}>
                    <Text style={styles.row}>Pay: ${result.pay.toFixed(2)}</Text>
                    <Text style={styles.row}>Overtime pay: ${result.overtime.toFixed(2)}</Text>
                    <Text style={styles.row}>Total pay: ${result.total.toFixed(2)}</Text>
                    <Text style={styles.row}>Tax: ${result.tax.toFixed(2)}</Text>
                </View>
            )}

            <View style={{ marginTop: 24 }}>
                <Button title="About" onPress={() => navigation.navigate('About')} />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20 },
    label: { fontSize: 16, marginTop: 12, marginBottom: 4 },
    input: { borderWidth: 1, borderColor: '#999', borderRadius: 6, padding: 10, fontSize: 16, marginBottom: 8 },
    error: { color: 'red', marginTop: 10 },
    results: { marginTop: 20, padding: 14, backgroundColor: '#eef', borderRadius: 8 },
    row: { fontSize: 18, marginVertical: 3 },
});