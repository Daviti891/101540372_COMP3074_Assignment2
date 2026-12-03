import { View, Text, Button, StyleSheet } from 'react-native';

export default function AboutScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Full Name</Text>
            <Text style={styles.value}>Daviti Sidana</Text>
            <Text style={styles.label}>Student ID</Text>
            <Text style={styles.value}>101540372</Text>
            <Button title="Back to Main" onPress={() => navigation.navigate('Main')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24, justifyContent: 'center' },
    label: { fontSize: 14, color: '#666' },
    value: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
});