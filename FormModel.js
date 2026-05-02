import React, { useState } from "react";
import { View, TextInput, Button, Modal } from "react-native";
import { Formik } from "formik";

export default function FormModal() {
  const [visible, setVisible] = useState(false);

  return (
    <View>
      <Button title="Open Modal Form" onPress={() => setVisible(true)} />

      <Modal visible={visible} animationType="slide">
        <View style={{ padding: 20 }}>
          <Formik
            initialValues={{ note: "" }}
            onSubmit={(values) => {
              console.log(values);
              setVisible(false);
            }}
          >
            {({ handleChange, handleSubmit, values }) => (
              <View>
                <TextInput
                  placeholder="Enter Note"
                  onChangeText={handleChange("note")}
                  value={values.note}
                  style={{ borderWidth: 1, marginBottom: 10 }}
                />

                <Button title="Save" onPress={handleSubmit} />
                <Button title="Close" onPress={() => setVisible(false)} />
              </View>
            )}
          </Formik>
        </View>
      </Modal>
    </View>
  );
}