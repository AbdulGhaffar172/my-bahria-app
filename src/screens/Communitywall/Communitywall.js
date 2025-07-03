import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Dimensions,
} from 'react-native';
import { WebView } from 'react-native-webview';

const Communitywall = () => {
  const [videos, setVideos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedVideoUrl, setSelectedVideoUrl] = useState(null);

  const fetchVideos = async () => {
    const requestOptions = {
      method: 'GET',
      redirect: 'follow',
    };

    try {
      const response = await fetch('https://mybahria.com.pk/api/videos', requestOptions);
      const result = await response.json();
      if (result?.status === 'success' && result?.emergency) {
        setVideos(result.emergency);
      }
    } catch (error) {
      console.error('Error fetching videos:', error);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const openVideo = (url) => {
    setSelectedVideoUrl(url);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Video List</Text>
      {videos.map((video) => (
        <TouchableOpacity
          key={video.video_id}
          style={styles.videoItem}
          onPress={() => openVideo(video.url)}
        >
          <Text style={styles.videoTitle}>{video.title}</Text>
        </TouchableOpacity>
      ))}

      {/* Modal for Video Player */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
            {selectedVideoUrl && (
              <WebView
                style={styles.webView}
                source={{ uri: selectedVideoUrl }}
                javaScriptEnabled={true}
                allowsInlineMediaPlayback={true}
              />
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const contentWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f8f8f8',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  videoItem: {
    padding: 15,
    backgroundColor: '#007bff',
    borderRadius: 8,
    marginVertical: 5,
  },
  videoTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: contentWidth * 0.9,
    height: '70%',
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 10,
  },
  closeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  webView: {
    flex: 1,
  },
});

export default Communitywall;
