import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import DownArrow from 'react-native-vector-icons/MaterialIcons';
import UpArrow from 'react-native-vector-icons/MaterialIcons';
import { FontText } from '../utils/CustomFont';
import PrimaryBtn from './PrimaryBtn';
import RenderHtml from 'react-native-render-html';

interface FaquestionProps {
  question: string;
  answer: string;
  index: number;
}

const Faquestion: React.FC<FaquestionProps> = ({ question, answer, index }) => {
  const [expanded, setExpanded] = useState<boolean>(false);

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.questioncontainer}
        onPress={toggleExpanded}>


        <View style={styles.questionTextContainer}>
          <Text style={styles.ques}>{index + 1}. </Text>

          <RenderHtml
            source={{ html: question }}
            systemFonts={['CormorantGaramond-Regular']}
            ignoredStyles={['fontFamily', 'color', 'fontSize']}
            tagsStyles={{
              // p: {
              //   ...FontText.regular,
              //   ...styles.questiontxt,
              // },
              text: {
                fontSize: 12,
                lineHeight: 22,
                fontFamily: FontText.light,
                color: '#7D7D7D',
              },
            }}
          />
        </View>


        <View style={styles.arrowContainer}>
          {expanded ? (
            <UpArrow name="keyboard-arrow-up" size={20} color="#000" />
          ) : (
            <DownArrow name="keyboard-arrow-down" size={20} color="#000" />
          )}
        </View>
      </TouchableOpacity>

      {expanded && (
        <View style={styles.answercontainer}>
          <RenderHtml
            contentWidth={300}
            source={{ html: answer }}
            tagsStyles={{
              p: {
                fontSize: 12,
                fontFamily: FontText.light,
                lineHeight: 22,
                color: '#575757',
              },
            }}
          />
        </View>
      )}
    </View>
  );
};

export default Faquestion;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  questioncontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  questionTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  questiontxt: {
    fontSize: 15,
    fontFamily: FontText.medium,
    color: '#000000',
    marginRight: 10,
  },
  answer: {
    fontSize: 12,
    fontFamily: FontText.light,
    lineHeight: 22,
    color: '#575757',
  },
  answercontainer: {
    marginTop: 0,
    alignItems: 'flex-start',
  },
  ques: {
    fontSize: 14,
    fontFamily: FontText.bold,
    // lineHeight: 22,
    marginTop: 5,
    color: '#575757',
    paddingRight: 5,
  },
  arrowContainer: {
    marginLeft: 'auto',
    marginRight: 8,
  },
});
