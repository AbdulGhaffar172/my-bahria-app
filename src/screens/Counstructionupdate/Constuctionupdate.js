import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

const Constructionupdate = () => {
  const [materials, setMaterials] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [priceData, setPriceData] = useState([]);

  // Fetch construction material list
  const fetchMaterials = async () => {
    const requestOptions = {
      method: 'GET',
      redirect: 'follow',
    };

    try {
      const response = await fetch(
        'https://mybahria.com.pk/api/construction_material_list',
        requestOptions
      );
      const result = await response.json();
      if (result?.status === 'success' && result?.emergency) {
        setMaterials(result.emergency);
      }
    } catch (error) {
      console.error('Error fetching materials:', error);
    }
  };

  // Fetch material price based on selected material
  const fetchMaterialPrice = async (id) => {
    const requestOptions = {
      method: 'GET',
      redirect: 'follow',
    };

    try {
      const response = await fetch(
        `https://mybahria.com.pk/api/construction_material_price/${id}`,
        requestOptions
      );
      const result = await response.json();
      if (result?.status === 'success' && result?.construction_material_price) {
        setPriceData(result.construction_material_price);
      }
    } catch (error) {
      console.error('Error fetching material prices:', error);
    }
  };

  // Handle material selection
  const handleMaterialSelect = (id) => {
    setSelectedMaterial(id);
    fetchMaterialPrice(id);
  };

  useEffect(() => {
    fetchMaterials();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Select Construction Material</Text>

      {/* Dropdown */}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedMaterial}
          onValueChange={(value) => handleMaterialSelect(value)}
          style={styles.picker}
        >
          <Picker.Item label="Select Material" value={null} />
          {materials.map((material) => (
            <Picker.Item
              key={material.id}
              label={material.title}
              value={material.id}
            />
          ))}
        </Picker>
      </View>

      {/* Table */}
      {priceData.length > 0 && (
        <View>
          <Text style={styles.tableHeader}>Material Prices</Text>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <Text style={[styles.tableCell, styles.tableHeaderCell]}>
                Title
              </Text>
              <Text style={[styles.tableCell, styles.tableHeaderCell]}>
                Price
              </Text>
              <Text style={[styles.tableCell, styles.tableHeaderCell]}>
                Unit
              </Text>
            </View>
            <FlatList
              data={priceData}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <View style={styles.tableRow}>
                  <Text style={styles.tableCell}>{item.material_title}</Text>
                  <Text style={styles.tableCell}>{item.price}</Text>
                  <Text style={styles.tableCell}>{item.unit_title}</Text>
                </View>
              )}
            />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color:'black'
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  picker: {
    height: 50,
    width: '100%',
  },
  tableHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color:'white',
    backgroundColor: 'firebrick',
    padding: 15,
     borderRadius: 5,
    elevation: 12, 
    marginBottom: 15,

  },
  table: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  tableCell: {
    flex: 1,
    padding: 10,
    textAlign: 'center',
    color:'black'
  },
  tableHeaderCell: {
    fontWeight: 'bold',
    backgroundColor: '#f0f0f0',
  },
});

export default Constructionupdate;
