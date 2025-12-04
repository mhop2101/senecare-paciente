import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
    page: { padding: 40 },
    section: { marginBottom: 12 },
    title: { fontSize: 20, marginBottom: 10 },
    label: { fontSize: 12, marginBottom: 4 },
    value: { fontSize: 12, marginBottom: 8 },
});

export type MyPdfProps = {
    message: string;
};

export const MyPdfDocument: React.FC<MyPdfProps> = ({ message }) => (
    <Document>
        <Page size="A4" style={styles.page}>
            <View style={styles.section}>
                <Text style={styles.title}>Senecare Report</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.label}>Message:</Text>
                <Text style={styles.value}>{message}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.label}>Note:</Text>
                <Text style={styles.value}>
                    This PDF was generated on the server and sent via Azure Mail.
                </Text>
            </View>
        </Page>
    </Document>
);
